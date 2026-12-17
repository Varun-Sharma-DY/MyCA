import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, CalendarRange, Gavel } from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { usePermissions } from '../../context/PermissionContext';
import { useAsync } from '../../hooks/useAsync';
import { cacheKeys } from '../../hooks/resourceCache';
import { noticeService } from '../../services/noticeService';
import { isOpenNotice } from '../../services/noticeLogic';
import { daysFromToday, getReferenceDate } from '../../services/clock';
import { ROUTES } from '../../constants/routes';
import type { ComplianceItem, GovernmentNotice } from '../../types';
import { ScrollArea } from '../ui/ScrollArea';

export const TIMELINE_DAYS = 60;

type Tone = 'overdue' | 'soon' | 'waiting' | 'upcoming';

export interface TimelineEntry {
  id: string;
  kind: 'compliance' | 'notice';
  code: string;
  title: string;
  date: string;
  days: number;
  tone: Tone;
}

interface Bucket {
  key: string;
  label: string;
  entries: TimelineEntry[];
}

const TONE: Record<Tone, { dot: string; chip: string; word: string }> = {
  overdue: { dot: 'bg-rose-500', chip: 'bg-rose-50 text-rose-900 ring-rose-200', word: 'Overdue' },
  soon: { dot: 'bg-amber-500', chip: 'bg-amber-50 text-amber-950 ring-amber-200', word: 'Due soon' },
  waiting: { dot: 'bg-violet-500', chip: 'bg-violet-50 text-violet-900 ring-violet-200', word: 'Needs information' },
  upcoming: { dot: 'bg-indigo-500', chip: 'bg-white/85 text-slate-800 ring-slate-900/[0.1]', word: 'Upcoming' }
};

const shortDate = (d: Date) => d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', timeZone: 'UTC' });

/** Open obligations and notice deadlines as entries, soonest first. */
export function buildTimeline(compliances: ComplianceItem[], notices: GovernmentNotice[]): TimelineEntry[] {
  const fromCompliance: TimelineEntry[] = compliances
    .filter(c => c.status !== 'NOT_APPLICABLE' && c.status !== 'COMPLETED')
    .map(c => ({
      id: c.id,
      kind: 'compliance',
      code: c.code,
      title: c.name,
      date: c.dueDate,
      days: c.daysRemaining,
      tone: c.status === 'OVERDUE' || c.daysRemaining < 0 ? 'overdue' : c.status === 'NEEDS_INFO' ? 'waiting' : c.status === 'DUE_SOON' ? 'soon' : 'upcoming'
    }));
  const fromNotices: TimelineEntry[] = notices
    .filter(n => isOpenNotice(n) && !!n.responseDeadline)
    .map(n => {
      const days = daysFromToday(n.responseDeadline!);
      return {
        id: n.id,
        kind: 'notice' as const,
        code: 'Notice',
        title: n.title,
        date: n.responseDeadline!,
        days,
        tone: days < 0 ? 'overdue' : days <= 7 ? 'soon' : 'upcoming'
      };
    });
  return [...fromCompliance, ...fromNotices].filter(e => e.days <= TIMELINE_DAYS).sort((a, b) => a.days - b.days);
}

/** Overdue first, then one bucket per week from the reference date. */
export function bucketTimeline(entries: TimelineEntry[], reference: Date): Bucket[] {
  const day = 86_400_000;
  const weeks = Math.ceil(TIMELINE_DAYS / 7);
  const buckets: Bucket[] = [{ key: 'overdue', label: 'Overdue', entries: entries.filter(e => e.days < 0) }];
  for (let w = 0; w < weeks; w++) {
    const from = w * 7;
    const to = Math.min(from + 6, TIMELINE_DAYS);
    buckets.push({
      key: `week-${w}`,
      label: `${shortDate(new Date(reference.getTime() + from * day))}`,
      entries: entries.filter(e => e.days >= from && e.days <= to)
    });
  }
  return buckets;
}

const relative = (days: number) =>
  days < 0 ? `${Math.abs(days)} day${days === -1 ? '' : 's'} overdue` : days === 0 ? 'due today' : `due in ${days} day${days === 1 ? '' : 's'}`;

interface Props {
  onOpenWorkflow: (item: ComplianceItem) => void;
  onOpenCalendar: () => void;
}

/**
 * The next 60 days at a glance: one column per week with every deadline in it,
 * so crunch weeks stand out. Only shows what the signed-in role may see.
 */
export const DeadlineTimeline: React.FC<Props> = ({ onOpenWorkflow, onOpenCalendar }) => {
  const { compliances, activeBusiness } = useBusiness();
  const { can } = usePermissions();
  const navigate = useNavigate();
  const businessId = activeBusiness?.id;
  const canNotices = can('notices.view');
  const canCompliance = can('compliance.view');

  const { data: notices } = useAsync(
    () => (businessId && canNotices ? noticeService.list(businessId) : Promise.resolve([] as GovernmentNotice[])),
    [businessId, canNotices],
    businessId && canNotices ? cacheKeys.notices(businessId) : undefined
  );

  const entries = useMemo(
    () => buildTimeline(canCompliance ? compliances : [], notices ?? []),
    [canCompliance, compliances, notices]
  );
  const buckets = useMemo(() => bucketTimeline(entries, getReferenceDate()), [entries]);
  const busiest = Math.max(1, ...buckets.map(b => b.entries.length));
  const [focused, setFocused] = useState<TimelineEntry | null>(null);
  const shown = focused ?? entries[0] ?? null;

  const open = (entry: TimelineEntry) => {
    if (entry.kind === 'notice') {
      navigate(ROUTES.noticeDetail(entry.id));
      return;
    }
    const item = compliances.find(c => c.id === entry.id);
    if (item) onOpenWorkflow(item);
  };

  const chip = (entry: TimelineEntry, wide = false) => (
    <button
      key={`${entry.kind}-${entry.id}`}
      type="button"
      onClick={() => open(entry)}
      onPointerEnter={() => setFocused(entry)}
      onFocus={() => setFocused(entry)}
      aria-label={`${entry.code} ${entry.title}, ${TONE[entry.tone].word}, ${relative(entry.days)}. Open`}
      className={`flex w-full rounded-lg px-2 py-1.5 text-left ring-1 ring-inset transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-md ${
        wide ? 'items-center gap-2' : 'flex-col gap-0.5'
      } ${TONE[entry.tone].chip}`}
    >
      <span className="flex min-w-0 items-start gap-1.5">
        {entry.kind === 'notice'
          ? <Gavel size={11} className="mt-[3px] shrink-0" aria-hidden="true" />
          : <span className={`mt-[5px] h-1.5 w-1.5 shrink-0 rounded-full ${TONE[entry.tone].dot}`} aria-hidden="true" />}
        {wide ? (
          <span className="min-w-0 truncate text-[12px] leading-snug">
            <span className="font-mono text-[11px] font-bold">{entry.code}</span>
            <span className="font-medium opacity-90"> · {entry.title}</span>
          </span>
        ) : (
          <span className="min-w-0 break-words font-mono text-[11px] font-bold leading-snug">{entry.code}</span>
        )}
      </span>
      <span className={`shrink-0 text-[10.5px] font-semibold tabular-nums opacity-75 ${wide ? 'ml-auto' : 'pl-3'}`}>{shortDate(new Date(entry.date))}</span>
    </button>
  );

  return (
    <section aria-labelledby="timeline-title" className="glass @container rounded-2xl p-5 sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200/70">
            <CalendarRange size={17} aria-hidden="true" />
          </span>
          <div>
            <h2 id="timeline-title" className="text-base font-semibold text-slate-900">Next {TIMELINE_DAYS} days</h2>
            <p className="text-xs text-slate-500">
              {entries.length === 0 ? 'No deadlines in this window' : `${entries.length} deadline${entries.length === 1 ? '' : 's'}, week by week`}
            </p>
          </div>
        </div>
        <button type="button" onClick={onOpenCalendar} className="inline-flex items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900">
          Open calendar <ArrowRight size={12} aria-hidden="true" />
        </button>
      </div>

      {entries.length === 0 ? (
        <p className="mt-4 rounded-xl bg-teal-50/70 px-4 py-3 text-sm text-teal-900 ring-1 ring-teal-200/70">
          Nothing is due in the next {TIMELINE_DAYS} days. New obligations and notices will appear here.
        </p>
      ) : (
        <>
          {/* Wide cards: a column per week, with a small histogram of how busy each week is */}
          <ScrollArea className="-mx-1 mt-5 hidden px-1 pb-1 @5xl:block">
            <ol className="grid grid-cols-10 gap-2">
              {buckets.map(bucket => {
                const n = bucket.entries.length;
                const overdue = bucket.key === 'overdue';
                return (
                  <li key={bucket.key} className={`flex min-w-0 flex-col rounded-xl p-1.5 ${overdue ? 'bg-rose-500/[0.06]' : 'bg-slate-900/[0.025]'}`}>
                    <div className="flex h-11 flex-col items-center justify-end border-b border-slate-900/[0.08]" aria-hidden="true">
                      {n > 0 && (
                        <>
                          <span className={`mb-0.5 text-[10.5px] font-bold tabular-nums ${overdue ? 'text-rose-700' : 'text-slate-500'}`}>{n}</span>
                          <span
                            className={`grow-up w-6 rounded-t-[5px] bg-linear-to-t ${overdue ? 'from-rose-500 to-rose-300' : 'from-indigo-500 to-teal-300'}`}
                            style={{ height: `${Math.round(6 + (n / busiest) * 18)}px` }}
                          />
                        </>
                      )}
                    </div>
                    <p className="mb-1.5 mt-1.5 whitespace-nowrap text-center text-[11px] font-bold text-slate-600">
                      {bucket.label}
                      <span className="sr-only">: {n} deadline{n === 1 ? '' : 's'}</span>
                    </p>
                    <div className="space-y-1">{bucket.entries.map(e => chip(e))}</div>
                  </li>
                );
              })}
            </ol>
          </ScrollArea>

          {/* Narrower cards: the weeks that have something in them, as lists */}
          <ol className="mt-4 grid grid-cols-1 gap-x-6 gap-y-3 @2xl:grid-cols-2 @5xl:hidden">
            {buckets.filter(b => b.entries.length).map(bucket => (
              <li key={bucket.key}>
                <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.08em] text-slate-500">
                  {bucket.key === 'overdue' ? 'Overdue' : `Week of ${bucket.label}`}
                </p>
                <div className="space-y-1.5">{bucket.entries.map(e => chip(e, true))}</div>
              </li>
            ))}
          </ol>

          {/* Details of the deadline under the pointer or focus */}
          {shown && (
            <div className="mt-4 hidden items-center gap-3 border-t border-slate-900/[0.06] pt-4 @5xl:flex" aria-live="polite">
              <span className={`rounded-md px-2 py-0.5 text-[11px] font-bold ring-1 ring-inset ${TONE[shown.tone].chip}`}>{TONE[shown.tone].word}</span>
              <p className="min-w-0 flex-1 truncate text-[13px] text-slate-700">
                <strong className="font-bold text-slate-900">{shown.title}</strong>
                {' · '}{shortDate(new Date(shown.date))} ({relative(shown.days)})
              </p>
              <button type="button" onClick={() => open(shown)} className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-indigo-700 hover:text-indigo-900">
                Open <ArrowRight size={12} aria-hidden="true" />
              </button>
            </div>
          )}
        </>
      )}
    </section>
  );
};
