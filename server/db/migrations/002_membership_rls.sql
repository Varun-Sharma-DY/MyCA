-- P4: row-level security that does not trust the request context.
-- 001 let any row through when app.business_id matched. From here a row is visible only if app.user_id
-- is an ACTIVE, unexpired member of app.business_id (and, for external professionals, the business still
-- allows them). So even a bug that sets the context for the wrong business exposes nothing.

-- ── helpers (invoker rights; they read only the caller's own membership row) ──
-- plpgsql on purpose: a SQL function would be inlined into the memberships policies that call it, and
-- PostgreSQL rejects a policy that (even indirectly) queries its own table. Opaque to the planner = no cycle.
CREATE FUNCTION app_role() RETURNS text LANGUAGE plpgsql STABLE AS $$
DECLARE r text;
BEGIN
  SELECT m.role INTO r FROM memberships m
  WHERE m.business_id = app_business_id() AND m.user_id = app_user_id()
    AND m.status = 'ACTIVE' AND (m.access_expires_at IS NULL OR m.access_expires_at >= current_date)
  LIMIT 1;
  RETURN r;
END $$;

CREATE FUNCTION app_is_member() RETURNS boolean LANGUAGE sql STABLE AS $$ SELECT app_role() IS NOT NULL $$;

-- Ids of the businesses where the caller has live access. Opaque (plpgsql) so businesses and memberships
-- policies, which refer to each other, never form a cycle the planner rejects.
CREATE FUNCTION app_my_business_ids() RETURNS SETOF text LANGUAGE plpgsql STABLE AS $$
BEGIN
  RETURN QUERY SELECT m.business_id FROM memberships m
    WHERE m.user_id = app_user_id() AND m.status = 'ACTIVE' AND (m.access_expires_at IS NULL OR m.access_expires_at >= current_date);
END $$;

-- Member AND not blocked by the business's "external professionals" switch.
CREATE FUNCTION app_access_ok() RETURNS boolean LANGUAGE sql STABLE AS $$
  SELECT CASE
    WHEN app_role() IS NULL THEN false
    WHEN app_role() = 'EXTERNAL_CA' THEN coalesce(
      (SELECT (p.data -> 'privacy' ->> 'allowExternalProfessionalAccess')::boolean
         FROM business_preferences p WHERE p.business_id = app_business_id()), true)
    ELSE true
  END
$$;

-- True only for a row created by the current transaction (used to let a creator bootstrap their own business).
CREATE FUNCTION app_row_is_new(row_xmin xid) RETURNS boolean LANGUAGE sql STABLE AS $$
  SELECT row_xmin::text = (pg_current_xact_id()::xid)::text
$$;

GRANT EXECUTE ON FUNCTION app_role(), app_is_member(), app_access_ok(), app_row_is_new(xid), app_my_business_ids() TO myca_app;

-- ── every plain tenant table: business context AND real membership ──
DO $$
DECLARE t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'file_objects','compliance_items','workflow_drafts','workflow_completions',
    'records','record_transactions','extracted_fields','record_links','reconciliation_streams',
    'discrepancies','discrepancy_resolutions','escalation_requests','notices','notice_attachments',
    'notice_timeline','accounting_connections','audit_log'
  ] LOOP
    EXECUTE format('DROP POLICY tenant_isolation ON %I', t);
    EXECUTE format($p$CREATE POLICY tenant_isolation ON %I
      USING (business_id = app_business_id() AND (SELECT app_access_ok()))
      WITH CHECK (business_id = app_business_id() AND (SELECT app_access_ok()))$p$, t);
  END LOOP;
END $$;

-- preferences hold the switch app_access_ok() reads, so this one checks membership only (no recursion)
DROP POLICY tenant_isolation ON business_preferences;
CREATE POLICY tenant_isolation ON business_preferences
  USING (business_id = app_business_id() AND (SELECT app_is_member()))
  WITH CHECK (business_id = app_business_id() AND (SELECT app_is_member()));

DROP POLICY own_notifications ON notifications;
CREATE POLICY own_notifications ON notifications
  USING (business_id = app_business_id() AND user_id = app_user_id() AND (SELECT app_access_ok()))
  WITH CHECK (business_id = app_business_id() AND (SELECT app_access_ok()));

-- ── businesses ──
DROP POLICY businesses_select ON businesses;
DROP POLICY businesses_update ON businesses;
CREATE POLICY businesses_select ON businesses FOR SELECT USING (
  (id = app_business_id() AND (SELECT app_access_ok()))
  OR id IN (SELECT app_my_business_ids())
  OR (created_by = app_user_id() AND app_row_is_new(xmin))   -- the creator, inside the creating transaction only
);
CREATE POLICY businesses_update ON businesses FOR UPDATE
  USING (id = app_business_id() AND (SELECT app_access_ok()))
  WITH CHECK (id = app_business_id() AND (SELECT app_access_ok()));

-- ── memberships ──
-- Read: your own rows (including an invitation addressed to your email), or the business you are acting in.
-- NOTE: the second branch cannot itself test membership without recursing into this table; the API only sets
-- app.business_id after a membership check, and every other table re-checks membership in the database.
DROP POLICY memberships_select ON memberships;
DROP POLICY memberships_insert ON memberships;
DROP POLICY memberships_update ON memberships;
CREATE POLICY memberships_select ON memberships FOR SELECT USING (
  user_id = app_user_id()
  OR business_id = app_business_id()
  OR (user_id IS NULL AND email = (SELECT u.email FROM users u WHERE u.id = app_user_id()))
);
-- Insert: an owner adds people; or a creator makes themselves the first owner of a business made in this transaction.
CREATE POLICY memberships_insert ON memberships FOR INSERT WITH CHECK (
  (business_id = app_business_id() AND app_role() = 'OWNER')
  OR (role = 'OWNER' AND status = 'ACTIVE' AND user_id = app_user_id()
      AND EXISTS (SELECT 1 FROM businesses b WHERE b.id = business_id AND b.created_by = app_user_id() AND app_row_is_new(b.xmin)))
);
-- Update: an owner manages members; an invitee may take up their own invitation (restricted by trigger below).
CREATE POLICY memberships_update ON memberships FOR UPDATE
  USING (
    (business_id = app_business_id() AND app_role() = 'OWNER')
    OR (user_id IS NULL AND status = 'INVITED' AND email = (SELECT u.email FROM users u WHERE u.id = app_user_id()))
  )
  WITH CHECK (
    (business_id = app_business_id() AND app_role() = 'OWNER')
    OR (user_id = app_user_id() AND status = 'ACTIVE')
  );

-- A non-owner can only turn their own invitation into active access, changing nothing else.
CREATE FUNCTION memberships_guard_update() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  IF app_role() IS DISTINCT FROM 'OWNER' THEN
    IF NOT (OLD.status = 'INVITED' AND NEW.status = 'ACTIVE' AND NEW.user_id = app_user_id()
            AND NEW.role = OLD.role AND NEW.email = OLD.email AND NEW.business_id = OLD.business_id
            AND NEW.access_expires_at IS NOT DISTINCT FROM OLD.access_expires_at) THEN
      RAISE EXCEPTION 'Only an owner can change a membership' USING ERRCODE = '42501';
    END IF;
  END IF;

  -- A business must always keep one active owner. Lock the other owners first so two owners
  -- demoting each other at the same moment cannot both succeed.
  IF OLD.role = 'OWNER' AND OLD.status = 'ACTIVE' AND (NEW.role <> 'OWNER' OR NEW.status <> 'ACTIVE') THEN
    PERFORM 1 FROM memberships m
      WHERE m.business_id = OLD.business_id AND m.id <> OLD.id AND m.role = 'OWNER' AND m.status = 'ACTIVE'
      FOR UPDATE;
    IF NOT FOUND THEN
      RAISE EXCEPTION 'A business must keep at least one active owner' USING ERRCODE = 'P0001';
    END IF;
  END IF;
  RETURN NEW;
END $$;
CREATE TRIGGER memberships_guard_update BEFORE UPDATE ON memberships
  FOR EACH ROW EXECUTE FUNCTION memberships_guard_update();
