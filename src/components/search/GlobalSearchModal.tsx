import React, { useState, useEffect, useMemo } from 'react';
import { Modal } from '../common/Modal';
import { EmptyState } from '../common/EmptyState';
import { Search, ShieldCheck, Layers, FileText, Building2 } from 'lucide-react';
import { useBusiness } from '../../context/BusinessContext';
import { documentService, recordsService } from '../../services';
import { searchService } from '../../services/searchService';
import { DocumentRecord, BusinessRecordItem, SearchResultItem, SearchResultType } from '../../types';
import { NavTab } from '../layout/Sidebar';

interface GlobalSearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToTab: (tab: NavTab) => void;
  onOpenComplianceWorkflow: (complianceId: string) => void;
}

const TYPE_META: Record<SearchResultType, { label: string; icon: React.ElementType }> = {
  COMPLIANCE: { label: 'Compliance Obligations', icon: ShieldCheck },
  RECORD: { label: 'Business Records', icon: Layers },
  DOCUMENT: { label: 'Documents', icon: FileText },
  BUSINESS_INFO: { label: 'Business Information', icon: Building2 }
};

/**
 * Global search across compliance obligations, procedures, records,
 * documents, and business profile facts. Each result identifies its
 * category and opens the relevant detail page (compliance results open
 * the guided workflow directly).
 */
export const GlobalSearchModal: React.FC<GlobalSearchModalProps> = ({
  isOpen,
  onClose,
  onNavigateToTab,
  onOpenComplianceWorkflow
}) => {
  const { compliances, activeBusiness } = useBusiness();
  const [query, setQuery] = useState('');
  const [documents, setDocuments] = useState<DocumentRecord[]>([]);
  const [records, setRecords] = useState<BusinessRecordItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    if (loaded) return;
    let isMounted = true;
    (async () => {
      try {
        const businessId = activeBusiness?.id || 'demo-b1';
        const [docs, recs] = await Promise.all([
          documentService.getDocuments(businessId),
          recordsService.getRecords(businessId)
        ]);
        if (isMounted) {
          setDocuments(docs);
          setRecords(recs);
          setLoaded(true);
        }
      } catch {
        // silent — search simply returns fewer results
      }
    })();
    return () => { isMounted = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen]);

  const results = useMemo(
    () => searchService.search(query, { compliances, documents, records, business: activeBusiness }),
    [query, compliances, documents, records, activeBusiness]
  );

  const grouped = useMemo(() => {
    const groups: Record<SearchResultType, SearchResultItem[]> = {
      COMPLIANCE: [], RECORD: [], DOCUMENT: [], BUSINESS_INFO: []
    };
    results.forEach(r => groups[r.type].push(r));
    return groups;
  }, [results]);

  const handleSelect = (result: SearchResultItem) => {
    onClose();
    if (result.type === 'COMPLIANCE' && result.complianceId) {
      onOpenComplianceWorkflow(result.complianceId);
      return;
    }
    onNavigateToTab(result.navigateTab as NavTab);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Search MyCA"
      description="Search compliance obligations, records, documents, and business information"
      maxWidth="lg"
      id="global-search-modal"
    >
      <div className="space-y-4">
        <div className="relative">
          <input
            autoFocus
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search GSTR-1, bank statements, PAN, GSTIN..."
            className="w-full pl-9 pr-3 py-2.5 text-sm rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white placeholder:text-slate-400"
          />
          <Search size={15} className="absolute left-3 top-3 text-slate-400" />
        </div>

        {query.trim().length < 2 ? (
          <p className="text-xs text-slate-400 py-6 text-center">
            Type at least 2 characters to search across compliance obligations, business records, documents, and your business profile.
          </p>
        ) : results.length === 0 ? (
          <EmptyState
            icon={Search}
            title="No matches found"
            description={`Nothing matched "${query}" across obligations, records, documents, or business information.`}
          />
        ) : (
          <div className="space-y-4 max-h-[55vh] overflow-y-auto pr-1">
            {(Object.keys(TYPE_META) as SearchResultType[])
              .filter(type => grouped[type].length > 0)
              .map(type => {
                const meta = TYPE_META[type];
                const Icon = meta.icon;
                return (
                  <div key={type}>
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wide block mb-1.5">
                      {meta.label} ({grouped[type].length})
                    </span>
                    <div className="space-y-1.5">
                      {grouped[type].map(result => (
                        <button
                          key={result.id}
                          type="button"
                          onClick={() => handleSelect(result)}
                          className="w-full text-left p-2.5 rounded-lg border border-slate-200 hover:border-indigo-300 hover:bg-slate-50 transition-colors flex items-start gap-2.5"
                        >
                          <div className="w-7 h-7 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center shrink-0">
                            <Icon size={14} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 truncate">{result.title}</p>
                            {result.subtitle && (
                              <p className="text-[11px] text-slate-500 truncate">{result.subtitle}</p>
                            )}
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
          </div>
        )}
      </div>
    </Modal>
  );
};
