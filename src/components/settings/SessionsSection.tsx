import React, { useState } from 'react';
import { LogOut } from 'lucide-react';
import { useAsync } from '../../hooks/useAsync';
import { useAuth } from '../../context/AuthContext';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { activityHistoryService } from '../../services/activityHistoryService';
import { BODY, BTN_DANGER, Notice, Row, SettingsCard, formatDateTime } from './settingsUi';
import { InlineEmpty } from '../common/EmptyState';

function describeBrowser(ua: string): string {
  const browser = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Chrome\//.test(ua) ? 'Chrome' : /Firefox\//.test(ua) ? 'Firefox' : /Safari\//.test(ua) ? 'Safari' : 'Unknown browser';
  const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac OS X/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'unknown OS';
  return `${browser} on ${os}`;
}

const RecentSignIns: React.FC<{ businessId: string }> = ({ businessId }) => {
  const { data, error, isLoading } = useAsync(async () => {
    const all = await activityHistoryService.list(businessId);
    return all.filter(i => i.action === 'SESSION_SIGNED_IN' || i.action === 'SESSION_SIGNED_OUT').slice(0, 5);
  }, [businessId]);

  if (isLoading || error) return null;
  return (
    <SettingsCard title="Recent sign-ins">
      {!data || data.length === 0 ? (
        <InlineEmpty>No sign-ins have been recorded for this business yet.</InlineEmpty>
      ) : (
        <ul className="divide-y divide-slate-100">
          {data.map(i => (
            <li key={i.id} className="py-2 first:pt-0 last:pb-0">
              <p className="text-xs font-semibold text-slate-900">{i.actionLabel}</p>
              <p className="text-[11px] text-slate-500">{formatDateTime(i.timestamp)} · {i.actorName}</p>
            </li>
          ))}
        </ul>
      )}
    </SettingsCard>
  );
};

export const SessionsSection: React.FC = () => {
  const { user, logout } = useAuth();
  const { activeBusiness } = useBusiness();
  const { can, roleLabel } = usePermissions();
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState<string | null>(null);

  const onSignOut = async () => {
    setSigningOut(true);
    setSignOutError(null);
    try {
      await logout();
    } catch (e) {
      setSignOutError((e as Error)?.message || 'Could not sign out. Please try again.');
      setSigningOut(false);
    }
  };

  return (
    <div className="space-y-4">
      <SettingsCard title="This session">
        <dl>
          <Row label="Signed in as">{user?.fullName ?? '—'}</Row>
          <Row label="Email">{user?.email ?? '—'}</Row>
          <Row label="Role here">{roleLabel}</Row>
          <Row label="Browser">{describeBrowser(navigator.userAgent)}</Row>
          <Row label="Session storage">This browser only</Row>
        </dl>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="button" className={`${BTN_DANGER} inline-flex items-center gap-1.5`} disabled={signingOut} onClick={onSignOut}>
            <LogOut size={13} /> {signingOut ? 'Signing out...' : 'Sign out of this session'}
          </button>
          {signOutError && <span role="alert" className="text-xs text-rose-600 font-medium">{signOutError}</span>}
        </div>
        <div className="mt-3"><Notice>In this build sessions live in this browser only. Signing out of other devices would need a backend.</Notice></div>
      </SettingsCard>
      {can('audit.view') && activeBusiness && <RecentSignIns businessId={activeBusiness.id} />}
    </div>
  );
};
