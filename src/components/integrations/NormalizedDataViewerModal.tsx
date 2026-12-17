import React, { useState } from 'react';
import { Modal } from '../common/Modal';
import { integrationsService } from '../../services/integrationsService';
import { NormalizedAccountingRecord } from '../../types/integrations';
import { AccountingPlatformLogo } from './AccountingPlatformLogo';
import { 
  Database, 
  Search, 
  Filter, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  Layers, 
  Calendar,
  Building2,
  FileText,
  Tag,
  ArrowRight
} from 'lucide-react';
import { ScrollArea } from '../ui/ScrollArea';

interface NormalizedDataViewerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NormalizedDataViewerModal: React.FC<NormalizedDataViewerModalProps> = ({
  isOpen,
  onClose
}) => {
  const records = integrationsService.getNormalizedRecords();
  const [selectedRecord, setSelectedRecord] = useState<NormalizedAccountingRecord | null>(null);
  const [filterProvider, setFilterProvider] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredRecords = records.filter(r => {
    const matchesProvider = filterProvider === 'ALL' || r.sourceProvider === filterProvider;
    const matchesSearch = searchQuery.trim() === '' || 
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.counterpartyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.sourceRecordId.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesProvider && matchesSearch;
  });

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Imported Accounting Records (Normalized View)"
      description="View structured accounting data ingested from connected software with source traceability"
      maxWidth="2xl"
      id="normalized-data-viewer-modal"
    >
      <div className="space-y-4">
        {/* Source Traceability Explainer */}
        <div className="p-3 bg-indigo-50/70 rounded-xl border border-indigo-200/80 flex items-start gap-3">
          <Database size={18} className="text-indigo-600 shrink-0 mt-0.5" />
          <div className="text-xs text-indigo-950 space-y-0.5">
            <span className="font-bold block">Immutable Source Traceability</span>
            <p className="text-indigo-800 leading-relaxed text-[11px]">
              Every ledger entry, invoice, and expense retains its origin source identifier, batch reference, and timestamp. The compliance engine references these normalized records during tax liability calculations.
            </p>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="relative w-full sm:w-64">
            <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search title, party or ID..."
              className="w-full text-xs pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          <div className="flex items-center gap-1.5 w-full sm:w-auto justify-end">
            <span className="text-xs text-slate-500 font-medium">Source:</span>
            {['ALL', 'tally', 'zoho'].map(prov => (
              <button
                key={prov}
                type="button"
                onClick={() => setFilterProvider(prov)}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold transition-colors ${
                  filterProvider === prov
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {prov === 'ALL' ? 'All Sources' : prov === 'tally' ? 'TallyPrime' : 'Zoho Books'}
              </button>
            ))}
          </div>
        </div>

        {/* Records Table */}
        <div className="border border-slate-200 rounded-xl overflow-hidden shadow-2xs">
          <ScrollArea className="max-h-80 overflow-y-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 font-mono text-[11px] text-slate-600 sticky top-0 z-10">
                <tr>
                  <th className="py-2.5 px-3">Date & Source</th>
                  <th className="py-2.5 px-3">Entity & Title</th>
                  <th className="py-2.5 px-3">Counterparty</th>
                  <th className="py-2.5 px-3 text-right">Amount</th>
                  <th className="py-2.5 px-3 text-right">Tax</th>
                  <th className="py-2.5 px-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-slate-400">
                      No normalized accounting records matching your filter criteria.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map(rec => (
                    <tr key={rec.id} className="hover:bg-slate-50/80 transition-colors">
                      <td className="py-2.5 px-3 whitespace-nowrap">
                        <div className="font-mono text-[11px] text-slate-800 font-semibold">
                          {rec.recordDate}
                        </div>
                        <div className="flex items-center gap-1.5 mt-0.5">
                          <AccountingPlatformLogo provider={rec.sourceProvider} size="sm" />
                          <span className="text-[10px] text-slate-500 font-medium">
                            {rec.sourceProviderName}
                          </span>
                        </div>
                      </td>

                      <td className="py-2.5 px-3">
                        <div className="flex items-center gap-1.5">
                          <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-bold bg-slate-100 text-slate-700">
                            {rec.entityType}
                          </span>
                          <span className="font-semibold text-slate-900 line-clamp-1">
                            {rec.title}
                          </span>
                        </div>
                        <div className="text-[10px] font-mono text-slate-400 mt-0.5">
                          Ref: {rec.sourceRecordId}
                        </div>
                      </td>

                      <td className="py-2.5 px-3">
                        <div className="text-slate-800 font-medium line-clamp-1">
                          {rec.counterpartyName}
                        </div>
                        {rec.counterpartyGstinMasked && (
                          <div className="text-[10px] font-mono text-slate-500">
                            GST: {rec.counterpartyGstinMasked}
                          </div>
                        )}
                      </td>

                      <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900 whitespace-nowrap">
                        ₹{rec.amount.toLocaleString()}
                      </td>

                      <td className="py-2.5 px-3 text-right font-mono text-slate-600 whitespace-nowrap">
                        ₹{rec.taxAmount.toLocaleString()}
                      </td>

                      <td className="py-2.5 px-3 text-center whitespace-nowrap">
                        <button
                          type="button"
                          onClick={() => setSelectedRecord(rec)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-slate-100 hover:bg-indigo-50 hover:text-indigo-700 text-slate-700 text-[11px] font-semibold transition-colors cursor-pointer"
                        >
                          <span>Trace</span>
                          <ArrowRight size={10} />
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </ScrollArea>
        </div>

        {/* Selected Record Source Traceability Drawer / Inspection */}
        {selectedRecord && (
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-3">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <AccountingPlatformLogo provider={selectedRecord.sourceProvider} size="sm" />
                <div>
                  <span className="font-bold text-slate-900 text-xs block">
                    Source Record Traceability Inspection
                  </span>
                  <span className="text-[10px] font-mono text-slate-500">
                    Source ID: {selectedRecord.sourceRecordId}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRecord(null)}
                className="text-xs text-slate-400 hover:text-slate-700 font-semibold"
              >
                Close Trace
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[9px] font-mono text-slate-400 uppercase block">Source System</span>
                <strong className="text-slate-900">{selectedRecord.sourceProviderName}</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[9px] font-mono text-slate-400 uppercase block">Imported Timestamp</span>
                <strong className="text-slate-900 font-mono text-[10px]">{selectedRecord.importedTimestamp}</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[9px] font-mono text-slate-400 uppercase block">Accounting Period</span>
                <strong className="text-slate-900">{selectedRecord.accountingPeriod}</strong>
              </div>
              <div className="p-2 bg-white rounded border border-slate-200">
                <span className="text-[9px] font-mono text-slate-400 uppercase block">Voucher / Head</span>
                <strong className="text-slate-900 font-mono text-[10px] truncate block">
                  {selectedRecord.sourceTraceabilityDetails.ledgerHead || 'Sales'}
                </strong>
              </div>
            </div>

            {selectedRecord.requiresReview && selectedRecord.reviewReason && (
              <div className="p-2.5 bg-amber-50 rounded border border-amber-200 text-amber-900 text-[11px] flex items-start gap-2">
                <AlertTriangle size={13} className="text-amber-700 shrink-0 mt-0.5" />
                <span><strong>Review Note:</strong> {selectedRecord.reviewReason}</span>
              </div>
            )}
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <span className="text-[11px] text-slate-400 font-mono">
            {filteredRecords.length} records retrieved from verified accounting connectors
          </span>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-900 text-white text-xs font-semibold hover:bg-slate-800 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};
