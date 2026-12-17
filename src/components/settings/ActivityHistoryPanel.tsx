import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronRight, History, ShieldCheck, ShieldAlert } from 'lucide-react';
import type { ActivityHistoryItem, AuditCategory, AuditValue, ChainVerification } from '../../types';
import { useAsync } from '../../hooks/useAsync';
import { cacheKeys } from '../../hooks/resourceCache';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { activityHistoryService, filterHistory } from '../../services/activityHistoryService';
import { AUDIT_CATEGORY_LABEL, auditService } from '../../services/auditService';
import { ROLE_LABEL } from '../../services/accessControl';
import { deniedMessage } from '../common/RequirePermission';
import { ErrorState } from '../common/ErrorState';
import { LoadingState } from '../common/LoadingState';
import { EmptyState } from '../common/EmptyState';
import { PermissionDeniedState } from '../common/PermissionDeniedState';
import { BODY, BTN_SECONDARY, INPUT, StatusPill, formatDateTime } from './settingsUi';
import { Collapse } from '../ui/Collapse';

interface Props {
  limit?: number;
  compact?: boolean;
}

const SOURCE_LABEL: Record<string, string> = {
  USER_INTERFACE: 'In the app', SYSTEM: 'System', IMPORT: 'Import', INTEGRATION: 'Integration', DEMO_SEED: 'Demo data'
};

const ValueLines: React.FC<{ value: AuditValue | undefined }> = ({ value }) => {
  if (value === undefined || value === null) return <p className={BODY}>—</p>;
  if (typeof value !== 'object') return <p className="text-xs text-slate-900 break-words">{String(value)}</p>;
  return (
    <div className="space-y-0.5">
      {Object.entries(value).map(([k, v]) => (
        <p key={k} className="text-xs text-slate-900 break-words"><span className="text-slate-500">{k}:</span> {v === null || v === undefined ? '—' : typeof v === 'object' ? Object.entries(v as object).map(([a, b]) => `${a}: ${String(b)}`).join(', ') : String(v)}</p>
      ))}
    </div>
  );
};

const HistoryRow: React.FC<{ item: ActivityHistoryItem; compact: boolean }> = ({ item, compact }) => {
  const [open, setOpen] = useState(false);
  const hasDiff = item.previousValue !== undefined || item.newValue !== undefined;
  return (
    <li className="py-3 first:pt-0 last:pb-0">
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <span className="text-xs font-semibold text-slate-900">{item.actionLabel}</span>
        {!compact && (item.integrity === 'CHAIN' ? <StatusPill tone="green">Tamper-evident</StatusPill> : <StatusPill tone="slate">Earlier trail</StatusPill>)}
      </div>
      <p className={`${BODY} mt-0.5 break-words`}>{item.summary}</p>
      <p className="text-[11px] text-slate-500 mt-1 break-words">
        {formatDateTime(item.timestamp)} · {item.actorName}{item.actorRole ? ` (${ROLE_LABEL[item.actorRole]})` : ''}
        {!compact && <> · {item.entity.label}</>}
        {!compact && <> · {item.context ?? SOURCE_LABEL[item.source] ?? item.source}</>}
      </p>
      {!compact && hasDiff && (
        <>
          <button type="button" onClick={() => setOpen(o => !o)} aria-expanded={open} className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800">
            <ChevronRight size={12} className={`transition-transform duration-200 ${open ? 'rotate-90' : ''}`} aria-hidden="true" /> Previous → New
          </button>
          <Collapse open={open}>
            <div className="mt-2 grid sm:grid-cols-2 gap-2">
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5"><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500 mb-1">Previous</p><ValueLines value={item.previousValue} /></div>
              <div className="rounded-lg bg-slate-50 border border-slate-200 p-2.5"><p className="text-[10px] font-bold uppercase tracking-wide text-slate-500 mb-1">New</p><ValueLines value={item.newValue} /></div>
            </div>
          </Collapse>
        </>
      )}
    </li>
  );
};

export const ActivityHistoryPanel: React.FC<Props> = ({ limit, compact = false }) => {
  const { activeBusiness } = useBusiness();
  const { can, roleLabel } = usePermissions();
  const businessId = activeBusiness?.id;
  const allowed = can('audit.view');
  const { data, error, isLoading, retry } = useAsync(
    () => (businessId && allowed ? activityHistoryService.list(businessId) : Promise.resolve([] as ActivityHistoryItem[])),
    [businessId, allowed],
    businessId && allowed ? cacheKeys.history(businessId) : undefined
  );

  const [category, setCategory] = useState<AuditCategory | 'ALL'>('ALL');
  const [actorName, setActorName] = useState('');
  const [query, setQuery] = useState('');
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  const [verifying, setVerifying] = useState(false);
  const [verification, setVerification] = useState<ChainVerification | null>(null);
  const [verifyError, setVerifyError] = useState<string | null>(null);

  const people = useMemo(() => Array.from(new Set((data ?? []).map(i => i.actorName))).sort(), [data]);
  const items = useMemo(() => {
    const filtered = filterHistory(data ?? [], { category, actorName: actorName || undefined, query, from: from || undefined, to: to || undefined });
    return limit ? filtered.slice(0, limit) : filtered;
  }, [data, category, actorName, query, from, to, limit]);

  if (!allowed) return <PermissionDeniedState title="Activity history is not available" message={deniedMessage('audit.view', roleLabel)} />;
  if (isLoading) return <LoadingState message="Loading activity history..." subMessage="" />;
  if (error) return <ErrorState title="Could not load activity history" message={error} onRetry={retry} />;

  const verify = async () => {
    if (!businessId) return;
    setVerifying(true);
    setVerifyError(null);
    try {
      setVerification(await auditService.verifyChain(businessId));
    } catch (e) {
      setVerification(null);
      setVerifyError((e as Error)?.message || 'Could not check the history.');
    } finally {
      setVerifying(false);
    }
  };

  const filtersActive = category !== 'ALL' || !!actorName || !!query || !!from || !!to;

  return (
    <div className="space-y-4">
      {!compact && (
        <>
          <p className={BODY}>Entries are append-only: once recorded they are never edited or deleted.</p>

          <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs space-y-3">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter by category">
              {(['ALL', ...Object.keys(AUDIT_CATEGORY_LABEL)] as (AuditCategory | 'ALL')[]).map(c => (
                <button
                  key={c}
                  type="button"
                  aria-pressed={category === c}
                  onClick={() => setCategory(c)}
                  className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-colors ${category === c ? 'bg-indigo-600 border-indigo-600 text-white' : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'}`}
                >
                  {c === 'ALL' ? 'All' : AUDIT_CATEGORY_LABEL[c]}
                </button>
              ))}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
              <input aria-label="Search history" placeholder="Search" className={INPUT} value={query} onChange={e => setQuery(e.target.value)} />
              <select aria-label="Person" className={INPUT} value={actorName} onChange={e => setActorName(e.target.value)}>
                <option value="">Everyone</option>
                {people.map(p => <option key={p} value={p}>{p}</option>)}
              </select>
              <input aria-label="From date" type="date" className={INPUT} value={from} onChange={e => setFrom(e.target.value)} />
              <input aria-label="To date" type="date" className={INPUT} value={to} onChange={e => setTo(e.target.value)} />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className={`${BTN_SECONDARY} inline-flex items-center gap-1.5`} disabled={verifying} onClick={verify}>
                <ShieldCheck size={13} /> {verifying ? 'Checking...' : 'Verify integrity'}
              </button>
              {verification && (
                verification.ok
                  ? <span className="text-xs text-emerald-700 font-medium inline-flex items-center gap-1"><ShieldCheck size={13} /> Intact: {verification.checked} tamper-evident {verification.checked === 1 ? 'entry' : 'entries'} checked.</span>
                  : <span role="alert" className="text-xs text-rose-700 font-medium inline-flex items-start gap-1"><ShieldAlert size={13} className="mt-0.5 shrink-0" /> Broken at entry {verification.brokenAtSequence}: {verification.reason} ({verification.checked} checked before that.)</span>
              )}
              {verifyError && <span role="alert" className="text-xs text-rose-600 font-medium">{verifyError}</span>}
            </div>
          </div>
        </>
      )}

      {items.length === 0 ? (
        <EmptyState
          icon={History}
          title={filtersActive ? 'Nothing matches these filters' : 'No activity yet'}
          description={filtersActive ? 'Try clearing a filter or widening the date range.' : 'Changes to this business will appear here as they happen.'}
          actionLabel={filtersActive ? 'Clear filters' : undefined}
          onAction={filtersActive ? () => { setCategory('ALL'); setActorName(''); setQuery(''); setFrom(''); setTo(''); } : undefined}
        />
      ) : (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
          <ul className="divide-y divide-slate-100">
            {items.map(i => <HistoryRow key={i.id} item={i} compact={compact} />)}
          </ul>
        </div>
      )}
    </div>
  );
};
