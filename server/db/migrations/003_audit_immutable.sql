-- Defence in depth for the audit ledger. The API role already has INSERT/SELECT only, so UPDATE and DELETE fail on
-- privileges first. This trigger makes the same true for every other role, including the table owner and migrations:
-- changing history now needs a deliberate, visible act (disabling the trigger), and verify still catches the edit.
CREATE FUNCTION audit_log_immutable() RETURNS trigger LANGUAGE plpgsql AS $$
BEGIN
  RAISE EXCEPTION 'audit_log is append-only: % is not allowed', TG_OP USING ERRCODE = '42501';
END $$;

CREATE TRIGGER audit_log_no_change BEFORE UPDATE OR DELETE ON audit_log
  FOR EACH ROW EXECUTE FUNCTION audit_log_immutable();
CREATE TRIGGER audit_log_no_truncate BEFORE TRUNCATE ON audit_log
  FOR EACH STATEMENT EXECUTE FUNCTION audit_log_immutable();
