import React, { useState, useEffect, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { listItemMotion } from '../../components/ui/motionTokens';
import { useBusiness } from '../../context/BusinessContext';
import { readPreferencesSync } from '../../repositories/settingsRepository';
import { calendarService } from '../../services';
import { CalendarDeadline, EvidenceBasis } from '../../types';
import { DeadlineCard } from '../../components/calendar/DeadlineCard';
import { EmptyState } from '../../components/common/EmptyState';
import { EvidenceModal } from '../../components/compliance/EvidenceModal';
import { Calendar as CalendarIcon, Clock, AlertCircle, CircleCheck } from 'lucide-react';
import { PageHeader, MetaChip } from '../../components/ui/PageHeader';
import { SegmentedControl } from '../../components/ui/SegmentedControl';
import { Reveal, SkeletonList } from '../../components/ui/Skeleton';
import { useViewState } from '../../hooks/useViewState';
import { getReferenceDate } from '../../services/clock';
import { resourceCache, cacheKeys } from '../../hooks/resourceCache';

interface CalendarPageProps {
  onOpenWorkflowById: (complianceId: string) => void;
}

type Range = 'ALL' | 'THIS_WEEK' | 'THIS_MONTH';

export const CalendarPage: React.FC<CalendarPageProps> = ({ onOpenWorkflowById }) => {
  const reduceMotion = useReducedMotion();
  const { activeBusiness } = useBusiness();
  const bizKey = activeBusiness?.id || 'demo-b1';
  const [deadlines, setDeadlines] = useState<CalendarDeadline[] | null>(() => resourceCache.get<CalendarDeadline[]>(cacheKeys.deadlines(bizKey)) ?? null);
  const preferredRange = readPreferencesSync(activeBusiness?.id).compliance.defaultCalendarRange;
  const [selectedRange, setSelectedRange] = useViewState<Range>(
    `calendar.range:${activeBusiness?.id ?? 'none'}`,
    preferredRange === 'ALL_UPCOMING' ? 'ALL' : preferredRange
  );
  // "This month" follows the same reference date the deadline maths uses.
  const currentYearMonth = getReferenceDate().toISOString().slice(0, 7);
  const [evidence, setEvidence] = useState<EvidenceBasis | null>(null);

  useEffect(() => {
    let isMounted = true;
    calendarService.getDeadlines(activeBusiness?.id || 'demo-b1')
      .then(list => { resourceCache.set(cacheKeys.deadlines(bizKey), list); if (isMounted) setDeadlines(list); })
      .catch(() => { if (isMounted) setDeadlines([]); });
    return () => { isMounted = false; };
  }, [activeBusiness?.id]);

  const all = deadlines ?? [];

  const filteredDeadlines = useMemo(() => all.filter(d => {
    if (selectedRange === 'THIS_MONTH') return d.dueDate.startsWith(currentYearMonth);
    if (selectedRange === 'THIS_WEEK') return d.daysRemaining >= 0 && d.daysRemaining <= 7;
    return true;
  }), [all, selectedRange, currentYearMonth]);

  // Group into months so the list reads like a calendar.
  const groups = useMemo(() => {
    const map = new Map<string, CalendarDeadline[]>();
    for (const d of filteredDeadlines) {
      const key = d.dueDate.slice(0, 7);
      map.set(key, [...(map.get(key) ?? []), d]);
    }
    return Array.from(map.entries());
  }, [filteredDeadlines]);

  // Statutory deadlines are actionable obligations; NOT_APPLICABLE ones are shown but don't count as "due".
  const actionable = all.filter(d => d.status !== 'NOT_APPLICABLE');
  const overdueCount = actionable.filter(d => d.status === 'OVERDUE').length;
  const dueSoonCount = actionable.filter(d => d.status === 'DUE_SOON').length;
  const completedCount = actionable.filter(d => d.status === 'COMPLETED').length;
  const notApplicableCount = all.length - actionable.length;

  const monthName = (ym: string, opts: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' }) =>
    new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-IN', { ...opts, timeZone: 'UTC' });

  const evidenceFor = (d: CalendarDeadline): EvidenceBasis => ({
    id: `evidence_cal_${d.id}`,
    subjectType: 'COMPLIANCE_APPLICABILITY',
    subjectId: d.complianceId,
    title: d.title,
    reason: d.status === 'NOT_APPLICABLE'
      ? 'This obligation does not currently apply to your business — see the linked obligation for the full basis.'
      : `Statutory deadline mapped from ${d.statutoryAuthority} for ${d.category.replace('_', ' ')} obligations under your registered profile.`,
    businessFacts: activeBusiness ? [
      { label: 'Entity Type', value: activeBusiness.entityType.replace(/_/g, ' ') },
      { label: 'State', value: activeBusiness.operations.state }
    ] : [],
    procedureRef: { code: d.code, name: d.title },
    source: { type: 'RULE_ENGINE', note: `Statutory authority: ${d.statutoryAuthority}` },
    verificationStatus: 'VERIFIED'
  });

  const stats = [
    { label: 'Overdue', value: overdueCount, icon: AlertCircle, tone: overdueCount ? 'bg-rose-50 text-rose-800 ring-rose-200' : 'bg-white/70 text-slate-700 ring-slate-900/[0.08]' },
    { label: 'Due within 7 days', value: dueSoonCount, icon: Clock, tone: dueSoonCount ? 'bg-amber-50 text-amber-900 ring-amber-200' : 'bg-white/70 text-slate-700 ring-slate-900/[0.08]' },
    { label: 'Completed', value: completedCount, icon: CircleCheck, tone: 'bg-white/70 text-slate-700 ring-slate-900/[0.08]' }
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Calendar"
        eyebrowIcon={<CalendarIcon size={13} />}
        meta={<MetaChip>{monthName(currentYearMonth)}</MetaChip>}
        title="Deadlines"
        description={`Statutory due dates for ${activeBusiness?.legalName || 'your business'}, worked out from its registrations, entity type, headcount and turnover. Due dates are fixed by law; your record collection cadence (shown on each obligation) is yours to set.`}
        actions={
          <SegmentedControl<Range>
            ariaLabel="Date range"
            value={selectedRange}
            onChange={setSelectedRange}
            showCheck
            options={[
              { value: 'THIS_WEEK', label: 'This Week' },
              { value: 'THIS_MONTH', label: `This Month (${monthName(currentYearMonth, { month: 'short' })})` },
              { value: 'ALL', label: 'All Upcoming' }
            ]}
          />
        }
      />

      <section aria-label="Deadline summary" className="glass flex flex-col gap-4 rounded-2xl p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/80">
            <CalendarIcon size={20} aria-hidden="true" />
          </span>
          <div>
            <p className="text-sm font-bold text-slate-900">
              <span className="tabular-nums">{actionable.length}</span> obligation{actionable.length === 1 ? '' : 's'} tracked
            </p>
            <p className="text-xs text-slate-500">
              {notApplicableCount > 0 ? `${notApplicableCount} more listed as not applicable to your business` : 'All listed obligations apply to your business'}
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {stats.map(s => (
            <li key={s.label} className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold ring-1 ${s.tone}`}>
              <s.icon size={13} aria-hidden="true" />
              <span className="font-bold tabular-nums">{s.value}</span> {s.label}
            </li>
          ))}
        </ul>
      </section>

      <Reveal loading={deadlines === null} label="Loading deadlines" skeleton={<SkeletonList rows={5} />}>
        {filteredDeadlines.length === 0 ? (
          <EmptyState
            icon={CalendarIcon}
            title={selectedRange === 'THIS_WEEK' ? 'Nothing is due in the next 7 days' : 'No deadlines in this range'}
            description="There are no statutory due dates in this window. Switch to All Upcoming to see the full schedule for your business."
            actionLabel="Show all upcoming"
            onAction={() => setSelectedRange('ALL')}
          />
        ) : (
          <div className="relative space-y-8">
            <AnimatePresence initial={false} mode="popLayout">
            {groups.map(([ym, items]) => (
              <motion.section key={ym} aria-labelledby={`month-${ym}`} {...listItemMotion(!!reduceMotion)}>
                <div className="sticky top-0 z-10 -mx-2 mb-3 flex items-baseline gap-3 rounded-xl bg-[var(--glass-bg-chrome)] px-2 py-2 shadow-[0_1px_0_var(--glass-hairline)] backdrop-blur-md">
                  <h2 id={`month-${ym}`} className="font-display text-lg font-semibold text-slate-900">{monthName(ym)}</h2>
                  <span className="text-xs font-semibold tabular-nums text-slate-500">{items.length} due</span>
                </div>
                <ul className="relative space-y-3">
                  <AnimatePresence initial={false} mode="popLayout">
                  {items.map(deadline => (
                    <motion.li key={deadline.id} {...listItemMotion(!!reduceMotion)}>
                      <DeadlineCard
                        deadline={deadline}
                        onSelect={d => onOpenWorkflowById(d.complianceId)}
                        onViewEvidence={d => setEvidence(evidenceFor(d))}
                      />
                    </motion.li>
                  ))}
                  </AnimatePresence>
                </ul>
              </motion.section>
            ))}
            </AnimatePresence>
          </div>
        )}
      </Reveal>

      <EvidenceModal evidence={evidence} onClose={() => setEvidence(null)} />
    </div>
  );
};
