import React, { useState, useMemo } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { useBusiness } from '../../context/BusinessContext';
import { readPreferencesSync } from '../../repositories/settingsRepository';
import { ComplianceCard } from '../../components/compliance/ComplianceCard';
import { CategoryFilter } from '../../components/compliance/CategoryFilter';
import { EvidenceModal } from '../../components/compliance/EvidenceModal';
import { DataCompletenessPanel } from '../../components/compliance/DataCompletenessPanel';
import { EmptyState } from '../../components/common/EmptyState';
import { ShieldCheck, SearchX } from 'lucide-react';
import { ComplianceItem, ComplianceStatus, ComplianceCategory, EvidenceBasis } from '../../types';
import { getDataGaps, getEvidenceForCompliance } from '../../services/complianceEngine';
import { matchesQuery } from '../../services/searchService';
import { NavTab } from '../../components/layout/Sidebar';
import { PageHeader, MetaChip } from '../../components/ui/PageHeader';
import { useViewState } from '../../hooks/useViewState';

interface CompliancePageProps {
  onOpenWorkflow: (item: ComplianceItem) => void;
  onOpenQuickAction: () => void;
  onNavigateToTab: (tab: NavTab) => void;
}

export const CompliancePage: React.FC<CompliancePageProps> = ({
  onOpenWorkflow,
  onNavigateToTab
}) => {
  const { compliances, activeBusiness } = useBusiness();
  const reduce = useReducedMotion();
  const bizId = activeBusiness?.id ?? 'none';
  const prefs = readPreferencesSync(activeBusiness?.id).compliance;
  // Filters and search are remembered while you move around the app.
  const [statusFilter, setStatusFilter] = useViewState<'ALL' | ComplianceStatus>(`compliance.status:${bizId}`, prefs.defaultStatusFilter);
  const [categoryFilter, setCategoryFilter] = useViewState<'ALL' | ComplianceCategory>(`compliance.category:${bizId}`, 'ALL');
  const [searchQuery, setSearchQuery] = useViewState<string>(`compliance.query:${bizId}`, '');
  const [evidence, setEvidence] = useState<EvidenceBasis | null>(null);

  const dataGaps = useMemo(
    () => (activeBusiness ? getDataGaps(activeBusiness) : []),
    [activeBusiness]
  );

  const counts = useMemo(() => ({
    all: compliances.length,
    dueSoon: compliances.filter(c => c.status === 'DUE_SOON').length,
    overdue: compliances.filter(c => c.status === 'OVERDUE').length,
    upcoming: compliances.filter(c => c.status === 'UPCOMING').length,
    completed: compliances.filter(c => c.status === 'COMPLETED').length,
    needsInfo: compliances.filter(c => c.status === 'NEEDS_INFO').length,
    notApplicable: compliances.filter(c => c.status === 'NOT_APPLICABLE').length
  }), [compliances]);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim();
    return compliances.filter(item => {
      if (prefs.hideNotApplicable && item.status === 'NOT_APPLICABLE' && statusFilter !== 'NOT_APPLICABLE') return false;
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (categoryFilter !== 'ALL' && item.category !== categoryFilter) return false;
      if (q) {
        // Same fields as before (code, name, act, reason), now typo- and abbreviation-tolerant.
        return matchesQuery(q, [item.code, item.name, item.officialSource.actName, item.reasonApplicable]);
      }
      return true;
    });
  }, [compliances, statusFilter, categoryFilter, searchQuery, prefs.hideNotApplicable]);

  const blockingGaps = dataGaps.filter(g => g.impact !== 'IMPROVES_ACCURACY');
  const filtersActive = statusFilter !== 'ALL' || categoryFilter !== 'ALL' || searchQuery.trim() !== '';

  const resetFilters = () => {
    setStatusFilter('ALL');
    setCategoryFilter('ALL');
    setSearchQuery('');
  };

  return (
    <div className="space-y-6">
      <PageHeader
        eyebrow="Obligations"
        eyebrowIcon={<ShieldCheck size={13} />}
        meta={activeBusiness ? <MetaChip>{activeBusiness.legalName}</MetaChip> : undefined}
        title="Compliance obligations"
        description="Every obligation that applies to your business, why it applies, when it is due and the law behind it. Open one to prepare it step by step."
      />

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

      <CategoryFilter
        statusFilter={statusFilter}
        onSelectStatus={setStatusFilter}
        categoryFilter={categoryFilter}
        onSelectCategory={setCategoryFilter}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        counts={counts}
      />

      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500" aria-live="polite">
        <span>
          Showing <strong className="font-bold tabular-nums text-slate-800">{filteredItems.length}</strong> of {compliances.length} obligation{compliances.length === 1 ? '' : 's'}
          {prefs.hideNotApplicable && statusFilter !== 'NOT_APPLICABLE' && counts.notApplicable > 0 ? ' · not-applicable items hidden by your preferences' : ''}
        </span>
        {filtersActive && (
          <button type="button" onClick={resetFilters} className="font-bold text-indigo-700 hover:text-indigo-900">
            Clear filters
          </button>
        )}
      </div>

      {filteredItems.length === 0 ? (
        <EmptyState
          icon={searchQuery.trim() ? SearchX : ShieldCheck}
          title={searchQuery.trim() ? `No obligation matches “${searchQuery.trim()}”` : 'No obligations in this view'}
          description={
            searchQuery.trim()
              ? 'Search covers form codes, names, the governing act and why each obligation applies, and allows small spelling mistakes. Try a shorter term, or clear the filters to see everything.'
              : 'Nothing in your register has this status and category right now. Clear the filters to see every obligation that applies to your business.'
          }
          actionLabel="Clear filters"
          onAction={resetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <AnimatePresence initial={false}>
            {filteredItems.map(item => (
              <motion.div
                key={item.id}
                initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, transition: { duration: 0 } }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="flex"
              >
                <ComplianceCard
                  item={item}
                  onOpenWorkflow={onOpenWorkflow}
                  onViewEvidence={i => setEvidence(getEvidenceForCompliance(i, activeBusiness || undefined))}
                  onProvideInfo={() => onNavigateToTab('business')}
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <EvidenceModal evidence={evidence} onClose={() => setEvidence(null)} />
    </div>
  );
};
