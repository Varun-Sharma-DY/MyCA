import React, { useState, useMemo } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { readPreferencesSync } from '../../repositories/settingsRepository';
import { ComplianceCard } from '../../components/compliance/ComplianceCard';
import { CategoryFilter } from '../../components/compliance/CategoryFilter';
import { EvidenceModal } from '../../components/compliance/EvidenceModal';
import { DataCompletenessPanel } from '../../components/compliance/DataCompletenessPanel';
import { EmptyState } from '../../components/common/EmptyState';
import { ShieldCheck } from 'lucide-react';
import { ComplianceItem, ComplianceStatus, ComplianceCategory, EvidenceBasis } from '../../types';
import { getDataGaps, getEvidenceForCompliance } from '../../services/complianceEngine';
import { NavTab } from '../../components/layout/Sidebar';

interface CompliancePageProps {
  onOpenWorkflow: (item: ComplianceItem) => void;
  onOpenQuickAction: () => void;
  onNavigateToTab: (tab: NavTab) => void;
}

export const CompliancePage: React.FC<CompliancePageProps> = ({
  onOpenWorkflow,
  onOpenQuickAction,
  onNavigateToTab
}) => {
  const { compliances, activeBusiness } = useBusiness();
  const prefs = readPreferencesSync(activeBusiness?.id).compliance;
  const [statusFilter, setStatusFilter] = useState<'ALL' | ComplianceStatus>(prefs.defaultStatusFilter);
  const [categoryFilter, setCategoryFilter] = useState<'ALL' | ComplianceCategory>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [evidence, setEvidence] = useState<EvidenceBasis | null>(null);

  const dataGaps = useMemo(
    () => (activeBusiness ? getDataGaps(activeBusiness) : []),
    [activeBusiness]
  );

  // Counts for tabs
  const counts = useMemo(() => {
    return {
      all: compliances.length,
      dueSoon: compliances.filter(c => c.status === 'DUE_SOON').length,
      overdue: compliances.filter(c => c.status === 'OVERDUE').length,
      upcoming: compliances.filter(c => c.status === 'UPCOMING').length,
      completed: compliances.filter(c => c.status === 'COMPLETED').length,
      needsInfo: compliances.filter(c => c.status === 'NEEDS_INFO').length,
      notApplicable: compliances.filter(c => c.status === 'NOT_APPLICABLE').length,
    };
  }, [compliances]);

  // Filtered Compliances
  const filteredItems = useMemo(() => {
    return compliances.filter(item => {
      if (prefs.hideNotApplicable && item.status === 'NOT_APPLICABLE' && statusFilter !== 'NOT_APPLICABLE') return false;
      // Status filter
      if (statusFilter !== 'ALL' && item.status !== statusFilter) {
        return false;
      }
      // Category filter
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) {
        return false;
      }
      // Search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesCode = item.code.toLowerCase().includes(query);
        const matchesName = item.name.toLowerCase().includes(query);
        const matchesAct = item.officialSource.actName.toLowerCase().includes(query);
        const matchesReason = item.reasonApplicable.toLowerCase().includes(query);
        return matchesCode || matchesName || matchesAct || matchesReason;
      }
      return true;
    });
  }, [compliances, statusFilter, categoryFilter, searchQuery, prefs.hideNotApplicable]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="text-xs font-semibold text-indigo-700 bg-indigo-50 border border-indigo-200 px-2 py-0.5 rounded-full">
              Obligation Center
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Entity: {activeBusiness?.legalName}
            </span>
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
            Compliance Obligations & Procedures
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Every obligation applicable to your business, mapped against Companies Act 2013, CGST Act 2017, and Income Tax Act 1961
          </p>
        </div>
      </div>

      {/* Data completeness — what's missing, and why it matters, surfaced right where obligations live */}
      {dataGaps.filter(g => g.impact !== 'IMPROVES_ACCURACY').length > 0 && (
        <DataCompletenessPanel
          gaps={dataGaps.filter(g => g.impact !== 'IMPROVES_ACCURACY')}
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

      {/* Filter Bar */}
      <CategoryFilter
        statusFilter={statusFilter}
        onSelectStatus={setStatusFilter}
        categoryFilter={categoryFilter}
        onSelectCategory={setCategoryFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        counts={counts}
      />

      {/* List or Empty State */}
      {filteredItems.length === 0 ? (
        <EmptyState
          icon={ShieldCheck}
          title="No compliance items match your filter"
          description="Try selecting 'All' status or clearing search keywords to view other statutory obligations."
          actionLabel="Reset Filters"
          onAction={() => {
            setStatusFilter('ALL');
            setCategoryFilter('ALL');
            setSearchQuery('');
          }}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredItems.map(item => (
            <ComplianceCard
              key={item.id}
              item={item}
              onOpenWorkflow={onOpenWorkflow}
              onViewEvidence={i => setEvidence(getEvidenceForCompliance(i, activeBusiness || undefined))}
              onProvideInfo={() => onNavigateToTab('business')}
            />
          ))}
        </div>
      )}

      <EvidenceModal evidence={evidence} onClose={() => setEvidence(null)} />
    </div>
  );
};
