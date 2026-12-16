import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Plug } from 'lucide-react';
import { useAsync } from '../../hooks/useAsync';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { integrationsService } from '../../services/integrationsService';
import { ROUTES } from '../../constants/routes';
import { ErrorState } from '../common/ErrorState';
import { LoadingState } from '../common/LoadingState';
import { EmptyState } from '../common/EmptyState';
import { BODY, BTN_PRIMARY, Notice, SettingsCard, StatusPill, formatDateTime } from './settingsUi';

const STATUS_LABEL: Record<string, string> = {
  NOT_CONNECTED: 'Not connected', CONNECTING: 'Connecting', CONNECTED: 'Connected', CONNECTION_REQUIRED: 'Reconnection needed',
  CONNECTION_UNAVAILABLE: 'Unavailable', SYNCING: 'Syncing', SYNC_COMPLETE: 'Synced', SYNC_FAILED: 'Sync failed'
};

const toneOf = (s: string): 'green' | 'amber' | 'rose' | 'slate' =>
  s === 'CONNECTED' || s === 'SYNC_COMPLETE' ? 'green' : s === 'SYNC_FAILED' || s === 'CONNECTION_REQUIRED' ? 'rose' : s === 'SYNCING' || s === 'CONNECTING' ? 'amber' : 'slate';

export const IntegrationsSection: React.FC = () => {
  const { activeBusiness } = useBusiness();
  const { can } = usePermissions();
  const navigate = useNavigate();
  const businessId = activeBusiness?.id;
  const { data, error, isLoading, retry } = useAsync(
    () => (businessId ? integrationsService.getConnections(businessId) : Promise.resolve([])),
    [businessId]
  );

  if (isLoading) return <LoadingState message="Loading connections..." subMessage="" />;
  if (error) return <ErrorState title="Could not load connections" message={error} onRetry={retry} />;

  const manage = can('integrations.manage');

  return (
    <div className="space-y-4">
      {!data || data.length === 0 ? (
        <EmptyState icon={Plug} title="No accounting systems connected" description="When you connect an accounting system, it will be listed here." />
      ) : (
        <SettingsCard title="Connections">
          <ul className="divide-y divide-slate-100">
            {data.map(c => (
              <li key={c.id} className="py-3 first:pt-0 last:pb-0 flex flex-col gap-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-semibold text-slate-900">{c.providerName}</span>
                  <StatusPill tone={toneOf(c.status)}>{STATUS_LABEL[c.status] ?? c.status}</StatusPill>
                  {c.isDemoConnection && <StatusPill tone="indigo">Demo connection</StatusPill>}
                </div>
                {c.organizationName && <p className={BODY}>Organisation: {c.organizationName}</p>}
                <p className={BODY}>
                  Connected: {formatDateTime(c.connectedAt)} · Last synced: {c.lastSyncAt ? formatDateTime(c.lastSyncAt) : 'not yet'}
                </p>
              </li>
            ))}
          </ul>
        </SettingsCard>
      )}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={BTN_PRIMARY} disabled={!manage} onClick={() => navigate(ROUTES.integrations)}>Manage integrations</button>
      </div>
      {!manage && <Notice>Connections are read-only for your role. Connecting or changing them needs an Owner or Accountant / Finance role.</Notice>}
    </div>
  );
};
