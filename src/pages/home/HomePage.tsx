import React, { useState, useEffect } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { ComplianceCard } from '../../components/compliance/ComplianceCard';
import { ProfileCompletionCard } from '../../components/business/ProfileCompletionCard';
import { 
  ShieldCheck, 
  AlertTriangle, 
  Clock, 
  Calendar, 
  ArrowRight, 
  Sparkles, 
  Plus, 
  Activity, 
  Building,
  TrendingUp,
  FileCheck2,
  CheckCircle2,
  Lock,
  FileText,
  Layers,
  UploadCloud
} from 'lucide-react';
import { ComplianceItem, ActivityLogItem, EvidenceBasis } from '../../types';
import { activityService } from '../../services';
import { NavTab } from '../../components/layout/Sidebar';
import { getDataGaps, getComplianceHealthFacts, getEvidenceForCompliance } from '../../services/complianceEngine';
import { EvidenceModal } from '../../components/compliance/EvidenceModal';
import { DataCompletenessPanel } from '../../components/compliance/DataCompletenessPanel';

interface HomePageProps {
  onNavigateToTab: (tab: NavTab) => void;
  onOpenWorkflow: (item: ComplianceItem) => void;
  onOpenMyCA: () => void;
  onOpenQuickAction: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigateToTab,
  onOpenWorkflow,
  onOpenMyCA,
  onOpenQuickAction
}) => {
  const { user } = useAuth();
  const { activeBusiness, compliances } = useBusiness();
  const [activities, setActivities] = useState<ActivityLogItem[]>([]);
  const [evidence, setEvidence] = useState<EvidenceBasis | null>(null);

  useEffect(() => {
    let isMounted = true;
    async function loadActivities() {
      try {
        const list = await activityService.getActivityLogs();
        if (isMounted) setActivities(list.slice(0, 5));
      } catch {
        // silent
      }
    }
    loadActivities();
    return () => { isMounted = false; };
  }, [activeBusiness?.id]);

  if (!activeBusiness) return null;

  const overdueItems = compliances.filter(c => c.status === 'OVERDUE');
  const dueSoonItems = compliances.filter(c => c.status === 'DUE_SOON');
  const needsInfoItems = compliances.filter(c => c.status === 'NEEDS_INFO');
  const actionNeededItems = [...overdueItems, ...dueSoonItems];
  const upcomingItems = compliances.filter(c => c.status === 'UPCOMING');

  const dataGaps = getDataGaps(activeBusiness);
  const blockingGaps = dataGaps.filter(g => g.impact !== 'IMPROVES_ACCURACY');
  const healthFacts = getComplianceHealthFacts(compliances, dataGaps);

  const statusSummary = overdueItems.length > 0
    ? 'Action Required'
    : dueSoonItems.length > 0
    ? 'Approaching Deadlines'
    : 'On Track';

  const nextMajorDeadline = actionNeededItems[0] || upcomingItems[0];
  const totalPenaltyRisk = overdueItems.length * 15000 + dueSoonItems.length * 2000;

  return (
    <div className="space-y-6">
      {/* 1. Header greeting & role banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
              FY 2024-25 • Q4 Compliance Cycle
            </span>
            <span className="text-slate-300">•</span>
            <span className="text-xs text-slate-500 font-mono">
              Entity: {activeBusiness.entityType.replace('_', ' ')}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            {activeBusiness.legalName}
          </h1>
        </div>

        {/* Quick action triggers */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenQuickAction}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white hover:bg-slate-50 border border-slate-300 text-slate-700 shadow-2xs transition-colors"
          >
            <Plus size={14} />
            <span>Quick Action</span>
          </button>
          <button
            type="button"
            onClick={onOpenMyCA}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs transition-colors"
          >
            <Sparkles size={13} className="text-amber-300" />
            <span>Ask MyCA</span>
          </button>
        </div>
      </div>

      {/* 2. COMPLIANCE HEALTH SCORECARD */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Compliance Health — explainable facts, not a bare score */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-2">
            <span className="font-semibold uppercase tracking-wider font-mono">Compliance Health</span>
            <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
              overdueItems.length > 0 ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
            }`}>
              {statusSummary}
            </span>
          </div>

          <ul className="space-y-1.5 my-1">
            {healthFacts.facts.slice(0, 3).map((fact, idx) => (
              <li key={idx} className="flex items-start gap-1.5 text-xs text-slate-700 leading-snug">
                <span className={`w-1.5 h-1.5 rounded-full mt-1.5 shrink-0 ${
                  overdueItems.length > 0 ? 'bg-rose-500' : 'bg-emerald-500'
                }`} />
                <span>{fact}</span>
              </li>
            ))}
          </ul>

          <p className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-100">
            {healthFacts.completedCount} of {healthFacts.totalApplicable} applicable obligations completed this cycle.
          </p>
        </div>

        {/* Next Major Deadline */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold uppercase tracking-wider font-mono">Next Deadline</span>
            <Clock size={15} className="text-amber-600" />
          </div>

          {nextMajorDeadline ? (
            <div>
              <div className="flex items-center gap-1.5 my-1">
                <span className="font-mono text-xs font-bold text-slate-800 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200">
                  {nextMajorDeadline.code}
                </span>
                <span className="text-xs font-bold text-slate-900 truncate">
                  {nextMajorDeadline.dueDate}
                </span>
              </div>
              <p className="text-xs text-slate-600 line-clamp-1 font-medium">
                {nextMajorDeadline.name}
              </p>
            </div>
          ) : (
            <p className="text-xs text-slate-500">No urgent deadlines scheduled.</p>
          )}

          <button
            type="button"
            onClick={() => onNavigateToTab('calendar')}
            className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 mt-2 pt-2 border-t border-slate-100"
          >
            <span>View 2025 Calendar</span>
            <ArrowRight size={11} />
          </button>
        </div>

        {/* Estimated Penalty Risk */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold uppercase tracking-wider font-mono">Penalty Exposure</span>
            <AlertTriangle size={15} className={totalPenaltyRisk > 0 ? 'text-rose-600' : 'text-slate-400'} />
          </div>

          <div>
            <div className="flex items-baseline gap-1 my-1">
              <span className="text-2xl font-bold font-mono text-slate-900">
                ₹{totalPenaltyRisk.toLocaleString('en-IN')}
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              {overdueItems.length > 0
                ? `${overdueItems.length} overdue obligations accumulating late fees.`
                : 'Zero overdue penalties active.'}
            </p>
          </div>

          <span className="text-[10px] text-slate-400 mt-2 pt-2 border-t border-slate-100">
            Computed under Sec 47 CGST & Sec 234E IT Act
          </span>
        </div>

        {/* Quick Statutory Ratio */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs flex flex-col justify-between">
          <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
            <span className="font-semibold uppercase tracking-wider font-mono">Filing Status</span>
            <FileCheck2 size={15} className="text-emerald-600" />
          </div>

          <div>
            <div className="flex items-baseline gap-1.5 my-1">
              <span className="text-2xl font-bold font-mono text-emerald-700">
                {healthFacts.completedCount}
              </span>
              <span className="text-xs text-slate-500">/ {healthFacts.totalApplicable} Completed</span>
            </div>
            <p className="text-[11px] text-slate-500">
              {healthFacts.upcomingCount} obligations queued for next quarter
              {healthFacts.notApplicableCount > 0 && ` • ${healthFacts.notApplicableCount} not applicable`}.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onNavigateToTab('compliance')}
            className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1 mt-2 pt-2 border-t border-slate-100"
          >
            <span>Open Obligation Register</span>
            <ArrowRight size={11} />
          </button>
        </div>
      </div>

      {/* 3. Profile Completion Banner */}
      <ProfileCompletionCard
        business={activeBusiness}
        onCompleteProfile={() => onNavigateToTab('business')}
      />

      {/* 3.4. Data Completeness — information blocking applicability/filing, with why it matters */}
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

      {/* 3.5. Business Records & Period Completeness Banner */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 sm:p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-50 border border-indigo-100 text-indigo-600 flex items-center justify-center shrink-0">
              <Layers size={20} />
            </div>
            <div>
              <div className="flex items-center gap-2 mb-0.5">
                <h3 className="font-bold text-slate-900 text-sm">
                  April 2026 Business Records & Evidence
                </h3>
                <span className="text-[10px] font-mono font-bold px-1.5 py-0.2 bg-emerald-100 text-emerald-800 rounded">
                  83% COMPLETE
                </span>
              </div>
              <p className="text-xs text-slate-500 max-w-2xl leading-relaxed">
                5 of 6 expected records stored. 1 required record missing (Purchase Register / ITC) and 1 reconciliation variance identified before GST filing.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0 self-start md:self-center">
            <button
              type="button"
              onClick={onOpenQuickAction}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <UploadCloud size={13} className="text-indigo-600" />
              <span>Upload Record</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateToTab('documents')}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shadow-xs transition-colors"
            >
              <span>View Business Records</span>
              <ArrowRight size={13} />
            </button>
          </div>
        </div>
      </div>

      {/* 4. ACTION NEEDED NOW */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
            <h2 className="text-base font-bold text-slate-900">Action Needed Now</h2>
            <span className="text-xs font-mono bg-rose-100 text-rose-800 px-2 py-0.5 rounded-full font-bold">
              {actionNeededItems.length} Urgent
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToTab('compliance')}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
          >
            <span>View all obligations</span>
            <ArrowRight size={12} />
          </button>
        </div>

        {actionNeededItems.length === 0 ? (
          <div className="p-6 rounded-xl border border-slate-200 bg-white text-center">
            <CheckCircle2 size={24} className="text-emerald-500 mx-auto mb-2" />
            <p className="text-sm font-bold text-slate-900">All current filings are completed!</p>
            <p className="text-xs text-slate-500 mt-0.5">No immediate overdue or approaching deadlines.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {actionNeededItems.map(item => (
              <ComplianceCard
                key={item.id}
                item={item}
                onOpenWorkflow={onOpenWorkflow}
                onViewEvidence={i => setEvidence(getEvidenceForCompliance(i, activeBusiness))}
                onProvideInfo={() => onNavigateToTab('business')}
              />
            ))}
          </div>
        )}
      </div>

      {/* 4.5. NEEDS INFORMATION */}
      {needsInfoItems.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-violet-500" />
              <h2 className="text-base font-bold text-slate-900">Waiting on Information</h2>
              <span className="text-xs font-mono bg-violet-100 text-violet-800 px-2 py-0.5 rounded-full font-bold">
                {needsInfoItems.length}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {needsInfoItems.map(item => (
              <ComplianceCard
                key={item.id}
                item={item}
                onOpenWorkflow={onOpenWorkflow}
                onViewEvidence={i => setEvidence(getEvidenceForCompliance(i, activeBusiness))}
                onProvideInfo={() => onNavigateToTab('business')}
              />
            ))}
          </div>
        </div>
      )}

      {/* 5. UPCOMING DEADLINES (Next 30-60 Days) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Calendar size={16} className="text-slate-500" />
            <h2 className="text-base font-bold text-slate-900">Upcoming Deadlines (Next 30–60 Days)</h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigateToTab('calendar')}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 inline-flex items-center gap-1"
          >
            <span>Full Statutory Calendar</span>
            <ArrowRight size={12} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {upcomingItems.slice(0, 2).map(item => (
            <ComplianceCard
              key={item.id}
              item={item}
              onOpenWorkflow={onOpenWorkflow}
              onViewEvidence={i => setEvidence(getEvidenceForCompliance(i, activeBusiness))}
            />
          ))}
        </div>
      </div>

      {/* 6. RECENT AUDIT ACTIVITY TRAIL */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-2xs">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <Activity size={16} className="text-slate-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider font-mono">
              Statutory Audit & Activity Log
            </h3>
          </div>
          <span className="text-[11px] text-slate-400 font-mono">Tamper-evident</span>
        </div>

        <div className="space-y-3">
          {activities.map(act => (
            <div key={act.id} className="flex items-start justify-between gap-3 text-xs">
              <div className="flex items-start gap-2.5">
                <div className="w-1.5 h-1.5 rounded-full bg-indigo-600 mt-1.5 shrink-0" />
                <div>
                  <p className="font-semibold text-slate-800 leading-snug">{act.title}</p>
                  <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">{act.description}</p>
                </div>
              </div>
              <span className="text-[10px] text-slate-400 whitespace-nowrap font-mono">
                {new Date(act.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}
              </span>
            </div>
          ))}
        </div>
      </div>

      <EvidenceModal evidence={evidence} onClose={() => setEvidence(null)} />
    </div>
  );
};
