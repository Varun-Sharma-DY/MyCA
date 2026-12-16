import React from 'react';
import type { SourceTier } from '../../types';
import { useAsync } from '../../hooks/useAsync';
import { useBusiness } from '../../context/BusinessContext';
import { SOURCE_TIERS } from '../../services/trustHierarchy';
import { noticeService } from '../../services/noticeService';
import { integrationsService } from '../../services/integrationsService';
import { recordsService } from '../../services/recordsService';
import { ErrorState } from '../common/ErrorState';
import { LoadingState } from '../common/LoadingState';
import { EmptyState } from '../common/EmptyState';
import { BODY, Notice, SettingsCard } from './settingsUi';

const plural = (n: number, one: string, many: string) => `${n} ${n === 1 ? one : many}`;
const UNAVAILABLE = 'Could not be loaded right now.';

async function loadCounts(businessId: string, profilePct: number): Promise<Record<SourceTier, string>> {
  const [notices, connections, records] = await Promise.allSettled([
    noticeService.list(businessId),
    integrationsService.getConnections(businessId),
    recordsService.getRecords(businessId)
  ]);
  return {
    OFFICIAL: notices.status === 'fulfilled' ? `${plural(notices.value.length, 'government notice', 'government notices')} recorded.` : UNAVAILABLE,
    ACCOUNTING: connections.status === 'fulfilled'
      ? `${plural(connections.value.filter(c => c.status === 'CONNECTED' || c.status === 'SYNC_COMPLETE' || c.status === 'SYNCING').length, 'connected system', 'connected systems')}.`
      : UNAVAILABLE,
    UPLOADED_RECORD: records.status === 'fulfilled' ? `${plural(records.value.filter(r => r.isCurrentVersion).length, 'current record', 'current records')} uploaded.` : UNAVAILABLE,
    USER_ENTERED: `Business profile is ${profilePct}% complete.`,
    AI_INTERPRETATION: 'MyCA\'s explanations are labelled as such and never override the sources above.'
  };
}

export const DataSourcesSection: React.FC = () => {
  const { activeBusiness } = useBusiness();
  const businessId = activeBusiness?.id;
  const pct = activeBusiness?.profileCompletionPercentage ?? 0;
  const { data, error, isLoading, retry } = useAsync(
    () => (businessId ? loadCounts(businessId, pct) : Promise.reject(new Error('No business selected.'))),
    [businessId, pct]
  );

  if (!activeBusiness) return <EmptyState title="No business selected" description="Select a business to see what each data source holds." />;
  if (isLoading) return <LoadingState message="Checking data sources..." subMessage="" />;
  if (error || !data) return <ErrorState title="Could not load data sources" message={error ?? 'Unknown error.'} onRetry={retry} />;

  return (
    <div className="space-y-4">
      <SettingsCard title="Source ranking, most authoritative first">
        <ol className="space-y-3">
          {SOURCE_TIERS.map(t => (
            <li key={t.tier} className="flex gap-3">
              <span className="shrink-0 w-6 h-6 rounded-full bg-indigo-50 text-indigo-700 text-xs font-bold flex items-center justify-center">{t.rank}</span>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-900">{t.label}</p>
                <p className={`${BODY} mt-0.5`}>{t.description}</p>
                <p className="text-xs text-slate-900 mt-1">In this business: <span className="font-medium">{data[t.tier]}</span></p>
              </div>
            </li>
          ))}
        </ol>
      </SettingsCard>
      <Notice>When sources disagree MyCA shows the conflict and ranks the values; it never silently picks one.</Notice>
      <Notice>There is no direct government portal connection in this build. Official data reaches MyCA only through notices and documents you record.</Notice>
    </div>
  );
};
