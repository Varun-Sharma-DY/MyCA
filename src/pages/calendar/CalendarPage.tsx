import React, { useState, useEffect, useMemo } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { readPreferencesSync } from '../../repositories/settingsRepository';
import { calendarService } from '../../services';
import { CalendarDeadline, EvidenceBasis } from '../../types';
import { DeadlineCard } from '../../components/calendar/DeadlineCard';
import { EmptyState } from '../../components/common/EmptyState';
import { EvidenceModal } from '../../components/compliance/EvidenceModal';
import {
  Calendar as CalendarIcon,
  Clock,
  AlertCircle
} from 'lucide-react';

interface CalendarPageProps {
  onOpenWorkflowById: (complianceId: string) => void;
}

export const CalendarPage: React.FC<CalendarPageProps> = ({ onOpenWorkflowById }) => {
  const { activeBusiness } = useBusiness();
  const [deadlines, setDeadlines] = useState<CalendarDeadline[]>([]);
  const preferredRange = readPreferencesSync(activeBusiness?.id).compliance.defaultCalendarRange;
  const [selectedRange, setSelectedRange] = useState<'ALL' | 'THIS_WEEK' | 'THIS_MONTH'>(preferredRange === 'ALL_UPCOMING' ? 'ALL' : preferredRange);
  const [currentYearMonth, setCurrentYearMonth] = useState('2025-05');
  const [evidence, setEvidence] = useState<EvidenceBasis | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadDeadlines() {
      try {
        const list = await calendarService.getDeadlines(activeBusiness?.id || 'demo-b1');
        if (isMounted) setDeadlines(list);
      } catch {
        // silent
      }
    }
    loadDeadlines();
    return () => { isMounted = false; };
  }, [activeBusiness?.id]);

  const filteredDeadlines = useMemo(() => {
    return deadlines.filter(d => {
      if (selectedRange === 'THIS_MONTH') {
        return d.dueDate.startsWith(currentYearMonth);
      }
      if (selectedRange === 'THIS_WEEK') {
        return d.daysRemaining >= 0 && d.daysRemaining <= 7;
      }
      return true;
    });
  }, [deadlines, selectedRange, currentYearMonth]);

  // Statutory deadlines are actionable obligations; NOT_APPLICABLE ones are shown but don't count as "due".
  const actionable = deadlines.filter(d => d.status !== 'NOT_APPLICABLE');
  const overdueCount = actionable.filter(d => d.status === 'OVERDUE').length;
  const dueSoonCount = actionable.filter(d => d.status === 'DUE_SOON').length;
  const notApplicableCount = deadlines.length - actionable.length;

  const currentMonthLabel = new Date(currentYearMonth + '-01').toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
              Statutory Tax & Regulatory Calendar
            </span>
            <span className="text-xs text-slate-400 font-mono">
              FY 2024-25 / AY 2025-26
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Compliance Calendar & Deadlines
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Personalized to {activeBusiness?.legalName || 'your business'}'s registrations, entity type, employee count and turnover. Statutory due dates are fixed by law; your record collection cadence (shown on each obligation) is yours to set.
          </p>
        </div>

        {/* Range Tabs */}
        <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-slate-200 self-start sm:self-center shadow-2xs">
          {(['THIS_WEEK', 'THIS_MONTH', 'ALL'] as const).map(range => (
            <button
              key={range}
              type="button"
              onClick={() => setSelectedRange(range)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                selectedRange === range
                  ? 'bg-indigo-600 text-white shadow-2xs'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
              }`}
            >
              {range === 'THIS_WEEK' ? 'This Week' : range === 'THIS_MONTH' ? `This Month (${currentMonthLabel.split(' ')[0]})` : 'All Upcoming'}
            </button>
          ))}
        </div>
      </div>

      {/* Month Navigator Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center border border-indigo-100">
            <CalendarIcon size={20} />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900">{currentMonthLabel} Regulatory Cycle</h3>
            <p className="text-xs text-slate-500">
              {actionable.length} obligation{actionable.length === 1 ? '' : 's'} tracked
              {notApplicableCount > 0 && ` • ${notApplicableCount} not applicable to your business`}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs font-semibold">
          <div className="flex items-center gap-1.5 text-rose-700 bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-200">
            <AlertCircle size={13} />
            <span>{overdueCount} Overdue</span>
          </div>
          <div className="flex items-center gap-1.5 text-amber-800 bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200">
            <Clock size={13} />
            <span>{dueSoonCount} Due Soon</span>
          </div>
        </div>
      </div>

      {/* Deadline List */}
      <div className="space-y-3">
        {filteredDeadlines.length === 0 ? (
          <EmptyState
            icon={CalendarIcon}
            title="No deadlines scheduled for this filter"
            description="You have no statutory filings due in this time window."
            actionLabel="Show All Upcoming"
            onAction={() => setSelectedRange('ALL')}
          />
        ) : (
          filteredDeadlines.map(deadline => (
            <DeadlineCard
              key={deadline.id}
              deadline={deadline}
              onSelect={d => onOpenWorkflowById(d.complianceId)}
              onViewEvidence={d => setEvidence({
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
              })}
            />
          ))
        )}
      </div>

      <EvidenceModal evidence={evidence} onClose={() => setEvidence(null)} />
    </div>
  );
};
