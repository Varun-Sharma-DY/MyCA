import React, { useState } from 'react';
import { ChevronDown, ChevronRight, Users } from 'lucide-react';
import type { BusinessMembership, MemberStatus, UserRole } from '../../types';
import { useAsync } from '../../hooks/useAsync';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { memberService } from '../../services/memberService';
import {
  ASSIGNABLE_ROLES, ALL_PERMISSION_KEYS, PERMISSION_LABEL, ROLE_DESCRIPTION, ROLE_LABEL, checkRoleChange, permissionsForRole
} from '../../services/accessControl';
import { ConfirmDialog } from '../common/ConfirmDialog';
import { EmptyState } from '../common/EmptyState';
import { ErrorState } from '../common/ErrorState';
import { FormField } from '../common/FormField';
import { LoadingState } from '../common/LoadingState';
import { BODY, BTN_DANGER, BTN_PRIMARY, BTN_SECONDARY, INPUT, Notice, SettingsCard, StatusPill, formatDate } from './settingsUi';
import { ScrollArea } from '../ui/ScrollArea';
import { Collapse } from '../ui/Collapse';

const STATUS_TONE: Record<MemberStatus, 'green' | 'amber' | 'rose' | 'slate'> = { ACTIVE: 'green', INVITED: 'amber', SUSPENDED: 'rose', REMOVED: 'slate' };
const MATRIX_ROLES: UserRole[] = ['OWNER', 'FINANCE_ADMIN', 'EMPLOYEE', 'EXTERNAL_CA'];

interface Pending {
  member: BusinessMembership;
  status: 'ACTIVE' | 'SUSPENDED' | 'REMOVED';
}

const ACTION_COPY = {
  ACTIVE: { title: 'Reactivate access?', verb: 'Reactivate', message: (n: string) => `${n} will be able to use this business again with their current role.` },
  SUSPENDED: { title: 'Suspend access?', verb: 'Suspend', message: (n: string) => `${n} will lose access until you reactivate them. Their history is kept.` },
  REMOVED: { title: 'Remove this person?', verb: 'Remove', message: (n: string) => `${n} will lose access. They will stay listed under Former members so the history of who had access is kept.` }
} as const;

const InviteForm: React.FC<{ businessId: string; onDone: () => Promise<void> }> = ({ businessId, onDone }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('EMPLOYEE');
  const [expiry, setExpiry] = useState('');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [done, setDone] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    setDone(null);
    try {
      const m = await memberService.invite({ businessId, email, fullName, role, accessExpiresAt: expiry || undefined, note });
      setDone(`Invitation recorded for ${m.email}.`);
      setFullName(''); setEmail(''); setExpiry(''); setNote(''); setRole('EMPLOYEE');
      await onDone();
    } catch (err) {
      setError((err as Error)?.message || 'Could not record the invitation.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <SettingsCard title="Invite someone">
      <form onSubmit={submit} className="space-y-3 max-w-md">
        <FormField id="invite-name" label="Full name" required>
          <input id="invite-name" className={INPUT} value={fullName} onChange={e => setFullName(e.target.value)} />
        </FormField>
        <FormField id="invite-email" label="Email" required>
          <input id="invite-email" type="email" className={INPUT} value={email} onChange={e => setEmail(e.target.value)} />
        </FormField>
        <FormField id="invite-role" label="Role" required>
          <select id="invite-role" className={INPUT} value={role} onChange={e => setRole(e.target.value as UserRole)}>
            {ASSIGNABLE_ROLES.map(r => <option key={r} value={r}>{ROLE_LABEL[r]}</option>)}
          </select>
        </FormField>
        {role === 'EXTERNAL_CA' && (
          <FormField id="invite-expiry" label="Access ends on" required description="External professionals get time-limited access.">
            <input id="invite-expiry" type="date" className={INPUT} value={expiry} onChange={e => setExpiry(e.target.value)} />
          </FormField>
        )}
        <FormField id="invite-note" label="Note">
          <input id="invite-note" className={INPUT} value={note} onChange={e => setNote(e.target.value)} />
        </FormField>
        <Notice>MyCA does not send email in this build. The invitation is recorded and activates when that person signs in with that email address.</Notice>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className={BTN_PRIMARY} disabled={busy}>{busy ? 'Recording...' : 'Record invitation'}</button>
          {done && <span className="text-xs text-emerald-700 font-medium" aria-live="polite">{done}</span>}
          {error && <span role="alert" className="text-xs text-rose-600 font-medium">{error}</span>}
        </div>
      </form>
    </SettingsCard>
  );
};

const MemberCard: React.FC<{
  m: BusinessMembership;
  members: BusinessMembership[];
  canManage: boolean;
  busy: boolean;
  onRole: (m: BusinessMembership, r: UserRole) => void;
  onExpiry: (m: BusinessMembership, d: string) => void;
  onStatus: (p: Pending) => void;
}> = ({ m, members, canManage, busy, onRole, onExpiry, onStatus }) => {
  const removed = m.status === 'REMOVED';
  return (
    <li className="py-3 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-semibold text-slate-900">{m.fullName}</span>
        <StatusPill tone={STATUS_TONE[m.status]}>{m.status}</StatusPill>
      </div>
      <p className={`${BODY} break-all`}>{m.email} · {ROLE_LABEL[m.role]}</p>
      {m.accessExpiresAt && <p className={BODY}>Access ends {formatDate(m.accessExpiresAt)}</p>}
      {m.note && <p className={`${BODY} italic break-words`}>{m.note}</p>}
      {canManage && !removed && (
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <select
            aria-label={`Role for ${m.fullName}`}
            className={`${INPUT} !w-auto`}
            disabled={busy}
            value={m.role}
            onChange={e => onRole(m, e.target.value as UserRole)}
          >
            {(ASSIGNABLE_ROLES.includes(m.role) ? ASSIGNABLE_ROLES : [m.role, ...ASSIGNABLE_ROLES]).map(r => (
              <option key={r} value={r} disabled={r !== m.role && !checkRoleChange(members, m, r).allowed}>{ROLE_LABEL[r]}</option>
            ))}
          </select>
          {m.role === 'EXTERNAL_CA' && (
            <input
              type="date"
              aria-label={`Access end date for ${m.fullName}`}
              className={`${INPUT} !w-auto`}
              disabled={busy}
              defaultValue={m.accessExpiresAt?.slice(0, 10) ?? ''}
              onBlur={e => e.target.value && e.target.value !== m.accessExpiresAt?.slice(0, 10) && onExpiry(m, e.target.value)}
            />
          )}
          {m.status === 'SUSPENDED'
            ? <button type="button" className={BTN_SECONDARY} disabled={busy} onClick={() => onStatus({ member: m, status: 'ACTIVE' })}>Reactivate</button>
            : <button type="button" className={BTN_SECONDARY} disabled={busy} onClick={() => onStatus({ member: m, status: 'SUSPENDED' })}>Suspend</button>}
          <button type="button" className={BTN_DANGER} disabled={busy} onClick={() => onStatus({ member: m, status: 'REMOVED' })}>Remove</button>
        </div>
      )}
    </li>
  );
};

const RolesPanel: React.FC = () => {
  const [open, setOpen] = useState(false);
  return (
    <SettingsCard title="What each role can do">
      <ul className="space-y-2 mb-3">
        {MATRIX_ROLES.map(r => <li key={r} className={BODY}><span className="font-semibold text-slate-900">{ROLE_LABEL[r]}.</span> {ROLE_DESCRIPTION[r]}</li>)}
      </ul>
      <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800">
        <ChevronRight size={12} className={`transition-transform duration-200 ${open ? 'rotate-90' : ''}`} aria-hidden="true" /> {open ? 'Hide' : 'Show'} full permission table
      </button>
      <Collapse open={open}>
        <ScrollArea className="mt-3">
          <table className="w-full text-xs">
            <thead>
              <tr className="text-left text-slate-500">
                <th className="py-1.5 pr-3 font-semibold">Permission</th>
                {MATRIX_ROLES.map(r => <th key={r} className="py-1.5 px-2 font-semibold text-center whitespace-nowrap">{ROLE_LABEL[r].split(' ')[0]}</th>)}
              </tr>
            </thead>
            <tbody>
              {ALL_PERMISSION_KEYS.map(p => (
                <tr key={p} className="border-t border-slate-100">
                  <td className="py-1.5 pr-3 text-slate-700">{PERMISSION_LABEL[p]}</td>
                  {MATRIX_ROLES.map(r => (
                    <td key={r} className="py-1.5 px-2 text-center">
                      {permissionsForRole(r).includes(p) ? <span className="text-emerald-700 font-bold" aria-label="Allowed">Yes</span> : <span className="text-slate-300" aria-label="Not allowed">-</span>}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </ScrollArea>
      </Collapse>
    </SettingsCard>
  );
};

export const UsersAccessSection: React.FC = () => {
  const { activeBusiness } = useBusiness();
  const { can, refresh } = usePermissions();
  const businessId = activeBusiness?.id;
  const canManage = can('users.manage');
  const { data, error, isLoading, retry } = useAsync(
    () => (businessId ? memberService.getMembers(businessId) : Promise.resolve([] as BusinessMembership[])),
    [businessId]
  );
  const [pending, setPending] = useState<Pending | null>(null);
  const [busy, setBusy] = useState(false);
  const [actionError, setActionError] = useState<string | null>(null);
  const [showFormer, setShowFormer] = useState(false);

  if (isLoading && !data) return <LoadingState message="Loading people..." subMessage="" />;
  if (error) return <ErrorState title="Could not load users" message={error} onRetry={retry} />;
  if (!businessId) return <EmptyState icon={Users} title="No business selected" description="Select a business to see who has access." />;

  const members = data ?? [];
  const current = members.filter(m => m.status !== 'REMOVED');
  const former = members.filter(m => m.status === 'REMOVED');

  const apply = async (fn: () => Promise<unknown>) => {
    setBusy(true);
    setActionError(null);
    try {
      await fn();
      retry();
      await refresh();
    } catch (e) {
      setActionError((e as Error)?.message || 'That change could not be made.');
      retry();
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="space-y-4">
      {!canManage && <Notice>You can see who has access but not change it. Managing users is limited to business owners.</Notice>}
      {actionError && <p role="alert" className="text-xs rounded-lg border border-rose-200 bg-rose-50 text-rose-700 px-3 py-2">{actionError}</p>}

      <SettingsCard title={`People with access (${current.length})`}>
        {current.length === 0 ? (
          <EmptyState icon={Users} title="No one has access yet" description="Invite someone to give them a role in this business." />
        ) : (
          <ul className="divide-y divide-slate-100">
            {current.map(m => (
              <MemberCard
                key={m.id}
                m={m}
                members={members}
                canManage={canManage}
                busy={busy}
                onRole={(mem, r) => void apply(() => memberService.changeRole(mem.id, businessId, r))}
                onExpiry={(mem, d) => void apply(() => memberService.setAccessExpiry(mem.id, businessId, d))}
                onStatus={setPending}
              />
            ))}
          </ul>
        )}
      </SettingsCard>

      {canManage && <InviteForm businessId={businessId} onDone={async () => { retry(); await refresh(); }} />}

      {former.length > 0 && (
        <SettingsCard title={`Former members (${former.length})`}>
          <button type="button" onClick={() => setShowFormer(s => !s)} aria-expanded={showFormer} className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800">
            <ChevronRight size={12} className={`transition-transform duration-200 ${showFormer ? 'rotate-90' : ''}`} aria-hidden="true" /> {showFormer ? 'Hide' : 'Show'} former members
          </button>
          <Collapse open={showFormer}>
            <ul className="divide-y divide-slate-100 mt-3">
              {former.map(m => (
                <MemberCard key={m.id} m={m} members={members} canManage={false} busy={busy} onRole={() => undefined} onExpiry={() => undefined} onStatus={() => undefined} />
              ))}
            </ul>
          </Collapse>
        </SettingsCard>
      )}

      <RolesPanel />

      {pending && (
        <ConfirmDialog
          isOpen
          onClose={() => setPending(null)}
          onConfirm={() => void apply(() => memberService.setStatus(pending.member.id, businessId, pending.status))}
          title={ACTION_COPY[pending.status].title}
          message={ACTION_COPY[pending.status].message(pending.member.fullName)}
          confirmLabel={ACTION_COPY[pending.status].verb}
          isDestructive={pending.status !== 'ACTIVE'}
        />
      )}
    </div>
  );
};
