import React, { useState, useEffect, useMemo } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import { usePermissions } from '../../context/PermissionContext';
import { ComplianceCard } from '../../components/compliance/ComplianceCard';
import { ProfileCompletionCard } from '../../components/business/ProfileCompletionCard';
import {
  AlertTriangle,
  Clock,
  Calendar,
  ArrowRight,
  Sparkles,
  Plus,
  Activity,
  CheckCircle2,
  Layers,
  UploadCloud,
  FileQuestion,
  ShieldCheck,
  PartyPopper
} from 'lucide-react';
import { ComplianceItem, ActivityLogItem, EvidenceBasis, BusinessRecordItem, ReconciliationStream } from '../../types';
import { activityService, recordsService } from '../../services';
import { NavTab } from '../../components/layout/Sidebar';
import { getDataGaps, getComplianceHealthFacts, getEvidenceForCompliance } from '../../services/complianceEngine';
import { EvidenceModal } from '../../components/compliance/EvidenceModal';
import { DataCompletenessPanel } from '../../components/compliance/DataCompletenessPanel';
import { getReferenceDate } from '../../services/clock';
import { isDemoMode } from '../../config/appConfig';
import { presetViewState } from '../../hooks/useViewState';
import { DeadlineTimeline } from '../../components/home/DeadlineTimeline';
import { resourceCache, cacheKeys } from '../../hooks/resourceCache';
import { Button } from '../../components/ui/Button';
import { SectionHeading } from '../../components/ui/PageHeader';
import { ComplianceStack, type HealthTone } from '../../components/ui/Glass3D';
import { Reveal, Skeleton, SkeletonText } from '../../components/ui/Skeleton';
import { InlineEmpty } from '../../components/common/EmptyState';
import { RollingNumber } from '../../components/ui/RollingNumber';

interface HomePageProps {
  onNavigateToTab: (tab: NavTab) => void;
  onOpenWorkflow: (item: ComplianceItem) => void;
  onOpenMyCA: () => void;
  onOpenQuickAction: () => void;
  onOpenUpload?: () => void;
}

/** Indian financial year (April–March) containing the given date. */
function financialYear(date: Date): string {
  const y = date.getUTCFullYear();
  const start = date.getUTCMonth() >= 3 ? y : y - 1;
  return `FY ${start}-${String((start + 1) % 100).padStart(2, '0')}`;
}

function greeting(date: Date): string {
  const h = date.getHours();
  return h < 12 ? 'Good morning' : h < 17 ? 'Good afternoon' : 'Good evening';
}

const formatDue = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateToTab,
  onOpenWorkflow,
  onOpenMyCA,
  onOpenQuickAction,
  onOpenUpload
}) => {
  const { user } = useAuth();
  const { can } = usePermissions();
  const { activeBusiness, compliances } = useBusiness();
  const bizKey = activeBusiness?.id ?? 'none';
  const [activities, setActivities] = useState<ActivityLogItem[] | null>(() => resourceCache.get<ActivityLogItem[]>(cacheKeys.activities(bizKey))?.slice(0, 5) ?? null);
  const [records, setRecords] = useState<BusinessRecordItem[] | null>(() => resourceCache.get<BusinessRecordItem[]>(cacheKeys.records(bizKey)) ?? null);
  const [reconciliations, setReconciliations] = useState<ReconciliationStream[]>(() => resourceCache.get<ReconciliationStream[]>(cacheKeys.reconciliations(bizKey)) ?? []);
  const [evidence, setEvidence] = useState<EvidenceBasis | null>(null);
  const canRecords = can('records.view');
  const canFinancials = can('financials.view');

  useEffect(() => {
    let isMounted = true;
    activityService.getActivityLogs()
      .then(list => { resourceCache.set(cacheKeys.activities(bizKey), list); if (isMounted) setActivities(list.slice(0, 5)); })
      .catch(() => { if (isMounted) setActivities([]); });
    return () => { isMounted = false; };
  }, [activeBusiness?.id]);

  // Records for the completeness card — only for roles that may see records.
  useEffect(() => {
    if (!activeBusiness || !canRecords) return;
    let isMounted = true;
    Promise.all([
      recordsService.getRecords(activeBusiness.id),
      canFinancials ? recordsService.getReconciliations(activeBusiness.id) : Promise.resolve([] as ReconciliationStream[])
    ])
      .then(([recs, recons]) => {
        resourceCache.set(cacheKeys.records(bizKey), recs);
        if (canFinancials) resourceCache.set(cacheKeys.reconciliations(bizKey), recons);
        if (isMounted) { setRecords(recs); setReconciliations(recons); }
      })
      .catch(() => { if (isMounted) setRecords([]); });
    return () => { isMounted = false; };
  }, [activeBusiness?.id, canRecords, canFinancials]);

  const recordStats = useMemo(() => (records ? recordsService.calculatePeriodCompleteness(records) : null), [records]);
  const currentPeriod = useMemo(() => recordsService.getPeriods().find(p => p.isCurrent) ?? recordsService.getPeriods()[0], []);

  if (!activeBusiness) return null;

  const businessId = activeBusiness.id;
  const overdueItems = compliances.filter(c => c.status === 'OVERDUE');
  const dueSoonItems = compliances.filter(c => c.status === 'DUE_SOON');
  const needsInfoItems = compliances.filter(c => c.status === 'NEEDS_INFO');
  const actionNeededItems = [...overdueItems, ...dueSoonItems];
  const upcomingItems = compliances.filter(c => c.status === 'UPCOMING');

  const dataGaps = getDataGaps(activeBusiness);
  const blockingGaps = dataGaps.filter(g => g.impact !== 'IMPROVES_ACCURACY');
  const healthFacts = getComplianceHealthFacts(compliances, dataGaps);

  const tone: HealthTone = overdueItems.length > 0 ? 'overdue' : dueSoonItems.length > 0 ? 'due-soon' : 'on-track';
  const statusSummary = tone === 'overdue' ? 'Action required' : tone === 'due-soon' ? 'Deadlines approaching' : 'On track';
  const nextDeadline = actionNeededItems[0] || upcomingItems[0];
  const followingDeadlines = [...actionNeededItems, ...upcomingItems].filter(i => i.id !== nextDeadline?.id).slice(0, 3);
  const variances = reconciliations.filter(r => r.status === 'CONFLICT' || r.status === 'PARTIALLY_MATCHED').length;

  const today = getReferenceDate();
  const firstName = user?.fullName?.split(' ')[0];

  /** Opens Compliance already filtered to the chosen status. */
  const openComplianceFiltered = (status: 'OVERDUE' | 'DUE_SOON' | 'NEEDS_INFO' | 'COMPLETED') => {
    presetViewState(`compliance.status:${businessId}`, status);
    presetViewState(`compliance.category:${businessId}`, 'ALL');
    presetViewState(`compliance.query:${businessId}`, '');
    onNavigateToTab('compliance');
  };

  const evidenceFor = (i: ComplianceItem) => setEvidence(getEvidenceForCompliance(i, activeBusiness));

  // Distribution of applicable obligations by state (a real count of each).
  const mix = [
    { key: 'OVERDUE', label: 'Overdue', count: healthFacts.overdueCount, bar: 'bg-rose-500' },
    { key: 'DUE_SOON', label: 'Due soon', count: healthFacts.dueSoonCount, bar: 'bg-amber-400' },
    { key: 'NEEDS_INFO', label: 'Needs information', count: healthFacts.needsInfoCount, bar: 'bg-violet-500' },
    { key: 'UPCOMING', label: 'Upcoming', count: healthFacts.upcomingCount, bar: 'bg-indigo-300' },
    { key: 'COMPLETED', label: 'Completed', count: healthFacts.completedCount, bar: 'bg-teal-500' }
  ];
  const mixTotal = mix.reduce((s, m) => s + m.count, 0);

  const tiles = [
    {
      label: 'Overdue',
      value: healthFacts.overdueCount,
      note: healthFacts.overdueCount === 0 ? 'Nothing is past its due date.' : 'Past the statutory due date.',
      icon: AlertTriangle,
      accent: healthFacts.overdueCount ? 'var(--color-rose-500)' : 'var(--color-slate-400)',
      iconTone: healthFacts.overdueCount ? 'text-rose-600 bg-rose-50 ring-rose-200' : 'text-slate-500 bg-slate-100 ring-slate-200',
      onClick: () => openComplianceFiltered('OVERDUE')
    },
    {
      label: 'Due within 7 days',
      value: healthFacts.dueSoonCount,
      note: healthFacts.dueSoonCount === 0 ? 'No deadlines this week.' : 'Prepare these first.',
      icon: Clock,
      accent: healthFacts.dueSoonCount ? 'var(--color-amber-500)' : 'var(--color-slate-400)',
      iconTone: healthFacts.dueSoonCount ? 'text-amber-700 bg-amber-50 ring-amber-200' : 'text-slate-500 bg-slate-100 ring-slate-200',
      onClick: () => openComplianceFiltered('DUE_SOON')
    },
    {
      label: 'Waiting on information',
      value: healthFacts.needsInfoCount,
      note: healthFacts.needsInfoCount === 0 ? 'Nothing is blocked.' : 'Cannot be prepared yet.',
      icon: FileQuestion,
      accent: healthFacts.needsInfoCount ? 'var(--color-violet-500)' : 'var(--color-slate-400)',
      iconTone: healthFacts.needsInfoCount ? 'text-violet-700 bg-violet-50 ring-violet-200' : 'text-slate-500 bg-slate-100 ring-slate-200',
      onClick: () => openComplianceFiltered('NEEDS_INFO')
    },
    {
      label: 'Completed this cycle',
      value: healthFacts.completedCount,
      suffix: `/ ${healthFacts.totalApplicable}`,
      note: `${healthFacts.upcomingCount} upcoming${healthFacts.notApplicableCount ? ` · ${healthFacts.notApplicableCount} not applicable` : ''}.`,
      icon: CheckCircle2,
      accent: 'var(--color-teal-500)',
      iconTone: 'text-teal-700 bg-teal-50 ring-teal-200',
      onClick: () => openComplianceFiltered('COMPLETED')
    }
  ];

  return (
    <div className="space-y-8" data-reveal-children="">
      {/* ── Hero: where things stand, in words, with the one next step ── */}
      <section aria-labelledby="home-title" data-edge="" className="glass-strong relative overflow-hidden rounded-[1.75rem] p-5 sm:p-7 lg:p-8">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-indigo-400/20 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 left-1/3 h-64 w-64 rounded-full bg-teal-300/20 blur-3xl" />

        <div className="relative grid gap-6 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center gap-2 text-[11px] font-semibold">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 text-indigo-800 ring-1 ring-indigo-200/70">
                <Calendar size={12} aria-hidden="true" /> {financialYear(today)}
              </span>
              {isDemoMode() && (
                <span className="rounded-full bg-white/80 px-2.5 py-1 text-slate-600 ring-1 ring-slate-900/[0.08]" title="Deadlines in this demonstration are calculated from a fixed reference date.">
                  Dates as of {formatDue(today.toISOString())}
                </span>
              )}
              <span className="rounded-full bg-white/80 px-2.5 py-1 capitalize text-slate-600 ring-1 ring-slate-900/[0.08]">
                {activeBusiness.entityType.replace(/_/g, ' ').toLowerCase()}
              </span>
            </div>

            <p className="text-sm font-semibold text-slate-500">{greeting(new Date())}{firstName ? `, ${firstName}` : ''}</p>
            <h1 id="home-title" className="mt-0.5 text-[1.75rem] leading-[1.12] sm:text-[2.25rem] font-semibold text-slate-900">
              {activeBusiness.legalName}
            </h1>

            <div className="mt-4 flex flex-wrap items-center gap-2.5">
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-slate-500">Compliance health</span>
              <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-bold ring-1 ${
                tone === 'overdue' ? 'bg-rose-50 text-rose-800 ring-rose-200' : tone === 'due-soon' ? 'bg-amber-50 text-amber-900 ring-amber-200' : 'bg-teal-50 text-teal-800 ring-teal-200'
              }`}>
                {tone === 'overdue' ? <AlertTriangle size={13} aria-hidden="true" /> : tone === 'due-soon' ? <Clock size={13} aria-hidden="true" /> : <ShieldCheck size={13} aria-hidden="true" />}
                {statusSummary}
              </span>
            </div>
            <ul className="mt-3 space-y-1.5">
              {healthFacts.facts.slice(0, 3).map((fact, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                  <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${tone === 'overdue' ? 'bg-rose-500' : tone === 'due-soon' ? 'bg-amber-500' : 'bg-teal-500'}`} aria-hidden="true" />
                  <span>{fact}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              {nextDeadline && (
                <Button
                  variant="primary"
                  size="lg"
                  magnetic
                  trailingIcon={<ArrowRight size={16} aria-hidden="true" />}
                  onClick={() => onOpenWorkflow(nextDeadline)}
                >
                  Prepare {nextDeadline.code}
                </Button>
              )}
              <Button variant="secondary" size="lg" leadingIcon={<Sparkles size={15} className="text-teal-600" aria-hidden="true" />} onClick={onOpenMyCA}>
                Ask MyCA
              </Button>
              <Button variant="ghost" size="lg" leadingIcon={<Plus size={16} aria-hidden="true" />} onClick={onOpenQuickAction}>
                Quick action
              </Button>
            </div>
          </div>

          <div className="hidden justify-self-center sm:block lg:pr-2">
            <ComplianceStack className="lg:scale-[1.18] lg:origin-center" completed={healthFacts.completedCount} total={healthFacts.totalApplicable} tone={tone} />
          </div>
        </div>

        {/* Status mix — counts of applicable obligations by state */}
        {mixTotal > 0 && (
          <div className="relative mt-7 border-t border-slate-900/[0.07] pt-5">
            <div className="mb-2 flex items-baseline justify-between gap-3">
              <p className="text-xs font-bold text-slate-700">Obligations by status</p>
              <p className="text-[11px] text-slate-500 tabular-nums">{mixTotal} applicable</p>
            </div>
            <div className="flex h-2.5 w-full overflow-hidden rounded-full bg-slate-900/[0.06]" role="img" aria-label={mix.filter(m => m.count).map(m => `${m.count} ${m.label.toLowerCase()}`).join(', ')}>
              {mix.filter(m => m.count > 0).map((m, i) => (
                <span
                  key={m.key}
                  className={`${m.bar} h-full origin-left wipe-right`}
                  style={{ width: `${(m.count / mixTotal) * 100}%`, animationDelay: `${i * 60}ms` }}
                />
              ))}
            </div>
            <ul className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1.5">
              {mix.map(m => (
                <li key={m.key} className="flex items-center gap-1.5 text-[11.5px] text-slate-600">
                  <span className={`h-2 w-2 rounded-full ${m.bar}`} aria-hidden="true" />
                  {m.label} <span className="font-bold tabular-nums text-slate-900">{m.count}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* ── At a glance ── */}
      <section aria-label="At a glance" className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4 stagger-in">
        {tiles.map((t, i) => (
          <button
            key={t.label}
            type="button"
            onClick={t.onClick}
            style={{ ['--i' as string]: i, ['--spot' as string]: `color-mix(in oklch, ${t.accent} 20%, transparent)` }}
            className="group glass flex flex-col overflow-hidden rounded-2xl p-4 text-left sm:p-5"
            aria-label={`${t.label}: ${t.value}${t.suffix ? ` ${t.suffix}` : ''}. Show in Compliance`}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-12 h-36 w-36 rounded-full opacity-70 transition-[opacity,scale] duration-300 group-hover:scale-125 group-hover:opacity-100"
              style={{ background: `radial-gradient(closest-side, color-mix(in oklch, ${t.accent} 22%, transparent), transparent)` }}
            />
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-semibold text-slate-600">{t.label}</span>
              <span className={`flex h-8 w-8 items-center justify-center rounded-xl ring-1 ${t.iconTone}`}>
                <t.icon size={16} aria-hidden="true" />
              </span>
            </div>
            <p className="mt-2 flex items-baseline gap-1.5">
              <RollingNumber value={t.value} className="font-display text-[2rem] font-semibold leading-none text-slate-900 tabular-nums" />
              {t.suffix && <span className="text-sm font-semibold text-slate-500 tabular-nums">{t.suffix}</span>}
            </p>
            <p className="mt-1.5 text-xs text-slate-500">{t.note}</p>
            <span className="mt-3 inline-flex items-center gap-1 text-[11.5px] font-bold text-indigo-700 opacity-80 transition-opacity group-hover:opacity-100">
              View <ArrowRight size={12} className="transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </span>
          </button>
        ))}
      </section>

      {/* ── Next deadline + records ── */}
      <div className="grid gap-4 lg:grid-cols-3">
        <section aria-labelledby="next-deadline" className="glass relative overflow-hidden rounded-2xl p-5 sm:p-6 lg:col-span-2">
          <div className="flex items-center justify-between gap-3">
            <h2 id="next-deadline" className="text-base font-semibold text-slate-900">Next deadline</h2>
            <button type="button" onClick={() => onNavigateToTab('calendar')} className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900">
              Open calendar <ArrowRight size={12} aria-hidden="true" />
            </button>
          </div>
          {nextDeadline ? (
            <div className="mt-4 flex flex-col gap-5 sm:flex-row sm:items-center">
              <div className={`flex h-20 w-20 shrink-0 flex-col items-center justify-center rounded-2xl ring-1 ${
                nextDeadline.status === 'OVERDUE' ? 'bg-rose-50 ring-rose-200' : nextDeadline.status === 'DUE_SOON' ? 'bg-amber-50 ring-amber-200' : 'bg-indigo-50 ring-indigo-200'
              }`}>
                <span className="text-[11px] font-bold uppercase tracking-wide text-slate-600">
                  {new Date(nextDeadline.dueDate).toLocaleDateString('en-IN', { month: 'short' })}
                </span>
                <span className="font-display text-3xl font-semibold leading-none text-slate-900 tabular-nums">
                  {new Date(nextDeadline.dueDate).getDate()}
                </span>
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-slate-900/[0.06] px-1.5 py-0.5 font-mono text-xs font-bold text-slate-800">{nextDeadline.code}</span>
                  <span className="text-xs font-semibold text-slate-500">{nextDeadline.category.replace('_', ' ')} · {nextDeadline.frequency.toLowerCase()}</span>
                </div>
                <p className="mt-1 text-[15px] font-bold leading-snug text-slate-900">{nextDeadline.name}</p>
                <p className={`mt-1 text-sm font-semibold ${nextDeadline.status === 'OVERDUE' ? 'text-rose-700' : nextDeadline.status === 'DUE_SOON' ? 'text-amber-800' : 'text-slate-600'}`}>
                  {(() => {
                    const d = nextDeadline.daysRemaining;
                    return d < 0 ? `${Math.abs(d)} day${Math.abs(d) === 1 ? '' : 's'} overdue` : d === 0 ? 'Due today' : `Due in ${d} day${d === 1 ? '' : 's'}`;
                  })()}
                  <span className="font-normal text-slate-500"> · {formatDue(nextDeadline.dueDate)}</span>
                </p>
              </div>
              <Button variant="secondary" trailingIcon={<ArrowRight size={15} aria-hidden="true" />} onClick={() => onOpenWorkflow(nextDeadline)}>
                View procedure
              </Button>
            </div>
          ) : null}
          {nextDeadline && followingDeadlines.length > 0 && (
            <div className="mt-5 border-t border-slate-900/[0.06] pt-4">
              <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">After that</p>
              <ul className="divide-y divide-slate-900/[0.05]">
                {followingDeadlines.map(item => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => onOpenWorkflow(item)}
                      className="group flex w-full items-center gap-3 rounded-lg px-1 py-2 text-left transition-colors hover:bg-slate-900/[0.03]"
                    >
                      <time dateTime={item.dueDate} className="w-14 shrink-0 text-xs font-bold tabular-nums text-slate-700">
                        {new Date(item.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                      </time>
                      <span className="shrink-0 rounded-md bg-slate-900/[0.06] px-1.5 py-0.5 font-mono text-[11px] font-bold text-slate-700">{item.code}</span>
                      <span className="min-w-0 flex-1 truncate text-[13px] font-medium text-slate-800">{item.name}</span>
                      <span className={`hidden shrink-0 text-[11.5px] font-semibold tabular-nums sm:inline ${item.status === 'DUE_SOON' ? 'text-amber-800' : item.status === 'OVERDUE' ? 'text-rose-700' : 'text-slate-500'}`}>
                        {item.daysRemaining < 0 ? `${Math.abs(item.daysRemaining)}d overdue` : `in ${item.daysRemaining}d`}
                      </span>
                      <ArrowRight size={13} className="shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-indigo-600" aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {!nextDeadline && (
            <div className="mt-4 flex items-center gap-3 rounded-xl bg-teal-50/70 p-4 ring-1 ring-teal-200/70">
              <PartyPopper size={18} className="text-teal-700" aria-hidden="true" />
              <p className="text-sm text-teal-900">No upcoming deadlines are scheduled for this business.</p>
            </div>
          )}
        </section>

        {canRecords && (
          <section aria-labelledby="records-card" className="glass flex flex-col rounded-2xl p-5 sm:p-6">
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70">
                <Layers size={17} aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <h2 id="records-card" className="text-base font-semibold text-slate-900">Business records</h2>
                <p className="truncate text-xs text-slate-500">{currentPeriod ? `${currentPeriod.label} cycle` : 'Current cycle'}</p>
              </div>
            </div>
            <Reveal
              loading={!recordStats}
              label="Loading record completeness"
              className="mt-4 flex-1"
              skeleton={<div className="space-y-3"><Skeleton className="h-9 w-24" /><Skeleton className="h-2 w-full rounded-full" /><SkeletonText lines={2} /></div>}
            >
              {recordStats && (
                <>
                  <p className="flex items-baseline gap-2">
                    <RollingNumber value={`${recordStats.percentage}%`} className="font-display text-[2rem] font-semibold leading-none text-slate-900 tabular-nums" />
                    <span className="text-xs text-slate-500">of required records received</span>
                  </p>
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-900/[0.07]" role="progressbar" aria-valuenow={recordStats.percentage} aria-valuemin={0} aria-valuemax={100} aria-label="Required records received">
                    <span className="block h-full origin-left rounded-full bg-gradient-to-r from-indigo-500 to-teal-500 wipe-right" style={{ width: `${recordStats.percentage}%` }} />
                  </div>
                  <ul className="mt-3 space-y-1 text-xs text-slate-600">
                    <li>{recordStats.receivedCount} record{recordStats.receivedCount === 1 ? '' : 's'} stored{recordStats.missingCount > 0 ? ` · ${recordStats.missingCount} required still missing` : ' · nothing required is missing'}</li>
                    {recordStats.needsReviewCount > 0 && <li>{recordStats.needsReviewCount} need your review</li>}
                    {canFinancials && variances > 0 && <li>{variances} reconciliation difference{variances === 1 ? '' : 's'} to resolve before filing</li>}
                  </ul>
                </>
              )}
            </Reveal>
            <div className="mt-4 flex flex-wrap gap-2">
              {can('records.upload') && onOpenUpload && (
                <Button size="sm" variant="soft" leadingIcon={<UploadCloud size={14} aria-hidden="true" />} onClick={onOpenUpload}>
                  Upload record
                </Button>
              )}
              <Button size="sm" variant="ghost" trailingIcon={<ArrowRight size={13} aria-hidden="true" />} onClick={() => onNavigateToTab('documents')}>
                View business records
              </Button>
            </div>
          </section>
        )}
      </div>

      {/* ── The next 60 days ── */}
      <DeadlineTimeline onOpenWorkflow={onOpenWorkflow} onOpenCalendar={() => onNavigateToTab('calendar')} />

      {/* ── Missing information that blocks applicability or filing ── */}
      {blockingGaps.length > 0 && (
        <DataCompletenessPanel
          gaps={blockingGaps}
          onProvideInformation={() => onNavigateToTab('business')}
          onViewBasis={gap => setEvidence({
            id: `evidence_${gap.id}`,
            subjectType: 'DATA_COMPLETENESS',
            subjectId: gap.id,
            title: gap.fieldLabel,
            reason: gap.reason,
            businessFacts: [],
            source: { type: 'RULE_ENGINE', note: 'Derived from MyCA\'s statutory applicability rules for your entity type, state, and headcount.' },
            verificationStatus: 'VERIFIED'
          })}
        />
      )}

      {/* ── Action needed now ── */}
      <section aria-labelledby="action-now" className="space-y-4">
        <SectionHeading
          id="action-now"
          title="Action needed now"
          icon={<AlertTriangle size={17} />}
          count={actionNeededItems.length}
          countLabel="urgent"
          countTone={overdueItems.length ? 'danger' : actionNeededItems.length ? 'warn' : 'default'}
          description="Overdue first, then anything due within the next 7 days."
          action={
            <button type="button" onClick={() => onNavigateToTab('compliance')} className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900">
              All obligations <ArrowRight size={12} aria-hidden="true" />
            </button>
          }
        />
        {actionNeededItems.length === 0 ? (
          <div className="glass flex items-center gap-3 rounded-2xl p-5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-50 text-teal-700 ring-1 ring-teal-200"><CheckCircle2 size={20} aria-hidden="true" /></span>
            <div>
              <p className="text-sm font-bold text-slate-900">Nothing is overdue or due this week</p>
              <p className="text-xs text-slate-500">Upcoming obligations are listed below and in the calendar.</p>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 stagger-in">
            {actionNeededItems.map((item, i) => (
              <div key={item.id} style={{ ['--i' as string]: i }} className="flex">
                <ComplianceCard item={item} onOpenWorkflow={onOpenWorkflow} onViewEvidence={evidenceFor} onProvideInfo={() => onNavigateToTab('business')} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ── Waiting on information ── */}
      {needsInfoItems.length > 0 && (
        <section aria-labelledby="needs-info" className="space-y-4">
          <SectionHeading
            id="needs-info"
            title="Waiting on information"
            icon={<FileQuestion size={17} />}
            count={needsInfoItems.length}
            countTone="info"
            description="These can't be prepared until the missing details are added."
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {needsInfoItems.map(item => (
              <div key={item.id} className="flex">
                <ComplianceCard item={item} onOpenWorkflow={onOpenWorkflow} onViewEvidence={evidenceFor} onProvideInfo={() => onNavigateToTab('business')} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Upcoming ── */}
      {upcomingItems.length > 0 && (
        <section aria-labelledby="upcoming" className="space-y-4">
          <SectionHeading
            id="upcoming"
            title="Upcoming deadlines"
            icon={<Calendar size={17} />}
            description="The next obligations after this week."
            action={
              <button type="button" onClick={() => onNavigateToTab('calendar')} className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900">
                Full calendar <ArrowRight size={12} aria-hidden="true" />
              </button>
            }
          />
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {upcomingItems.slice(0, 2).map(item => (
              <div key={item.id} className="flex">
                <ComplianceCard item={item} onOpenWorkflow={onOpenWorkflow} onViewEvidence={evidenceFor} />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ── Profile health + recent activity ── */}
      <div className="grid gap-4 lg:grid-cols-2">
        <ProfileCompletionCard business={activeBusiness} onCompleteProfile={() => onNavigateToTab('business')} />

        <section aria-labelledby="recent-activity" className="glass rounded-2xl p-5 sm:p-6">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Activity size={16} className="text-slate-500" aria-hidden="true" />
              <h2 id="recent-activity" className="text-base font-semibold text-slate-900">Recent activity</h2>
            </div>
            <span className="text-[11px] font-semibold text-slate-500">Recorded in the activity history</span>
          </div>
          <Reveal
            loading={activities === null}
            label="Loading recent activity"
            skeleton={<div className="space-y-4">{[0, 1, 2].map(i => <div key={i} className="flex gap-3"><Skeleton className="mt-1 h-2 w-2 rounded-full" /><div className="flex-1"><SkeletonText lines={2} /></div></div>)}</div>}
          >
            {activities && activities.length === 0 ? (
              <InlineEmpty>No activity yet. Filings you record, records you upload and changes you make will appear here.</InlineEmpty>
            ) : (
              <ol className="relative space-y-4 before:absolute before:bottom-1 before:left-[3px] before:top-1 before:w-px before:bg-slate-900/[0.08]">
                {(activities ?? []).map(act => (
                  <li key={act.id} className="relative flex items-start justify-between gap-3 pl-5">
                    <span className="absolute left-0 top-1.5 h-[7px] w-[7px] rounded-full bg-indigo-600 ring-2 ring-white" aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[13px] font-semibold leading-snug text-slate-900">{act.title}</p>
                      <p className="mt-0.5 text-xs leading-snug text-slate-500">{act.description}</p>
                    </div>
                    <time dateTime={act.timestamp} className="whitespace-nowrap text-[11px] font-semibold text-slate-400">
                      {new Date(act.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
                    </time>
                  </li>
                ))}
              </ol>
            )}
          </Reveal>
        </section>
      </div>

      <EvidenceModal evidence={evidence} onClose={() => setEvidence(null)} />
    </div>
  );
};
