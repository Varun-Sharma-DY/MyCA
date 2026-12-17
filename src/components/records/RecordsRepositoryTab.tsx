import React, { useState, useMemo } from 'react';
import { useBusiness } from '../../context/BusinessContext';
import { readPreferencesSync } from '../../repositories/settingsRepository';
import { useViewState } from '../../hooks/useViewState';
import {
  BusinessRecordItem,
  RecordCategory,
  RecordPeriod,
  DataTrustLevel,
  RecordIntelligence,
  RecordComplianceLink
} from '../../types';
import {
  FileText,
  Search,
  Filter,
  Download,
  Layers,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  UploadCloud,
  ExternalLink,
  History,
  Building2,
  HardDrive
} from 'lucide-react';
import { RECORD_CATEGORIES } from '../../api/mockData/sampleBusinessRecords';
import { ScrollArea } from '../ui/ScrollArea';

interface RecordsRepositoryTabProps {
  records: BusinessRecordItem[];
  selectedPeriod: RecordPeriod;
  onOpenUpload: (category?: RecordCategory) => void;
  onViewAuditTrail: (recordId?: string) => void;
  onOpenTraceability?: (recordId: string) => void;
  /** Execution layer: extracted fields per record, compliance usage, and the detail view. */
  intelligenceByRecord?: Record<string, RecordIntelligence>;
  linksForRecord?: (recordId: string) => RecordComplianceLink[];
  onOpenIntelligence?: (recordId: string) => void;
}

export const RecordsRepositoryTab: React.FC<RecordsRepositoryTabProps> = ({
  records,
  selectedPeriod,
  onOpenUpload,
  onViewAuditTrail,
  onOpenTraceability,
  intelligenceByRecord,
  linksForRecord,
  onOpenIntelligence
}) => {
  const { activeBusiness } = useBusiness();
  const vk = activeBusiness?.id ?? 'none';
  const [selectedCategory, setSelectedCategory] = useViewState<string>(`records.category:${vk}`, 'ALL');
  const [selectedStatus, setSelectedStatus] = useViewState<string>(`records.status:${vk}`, 'ALL');
  const [searchQuery, setSearchQuery] = useViewState<string>(`records.query:${vk}`, '');
  const [showSuperseded, setShowSuperseded] = useState<boolean>(readPreferencesSync(activeBusiness?.id).records.showSupersededVersions);

  const filteredRecords = useMemo(() => {
    return records.filter(rec => {
      // Period check
      if (rec.period.code !== selectedPeriod.code && selectedPeriod.code !== '2025-26') {
        // let them see records if matches or if all
      }

      // Superseded toggle
      if (!showSuperseded && rec.status === 'SUPERSEDED') {
        return false;
      }

      // Category filter
      if (selectedCategory !== 'ALL' && rec.category !== selectedCategory) {
        return false;
      }

      // Status filter
      if (selectedStatus !== 'ALL' && rec.status !== selectedStatus) {
        return false;
      }

      // Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = rec.name.toLowerCase().includes(q);
        const matchesSource = rec.accountSource.toLowerCase().includes(q);
        const matchesTags = rec.tags.some(t => t.toLowerCase().includes(q));
        const matchesSub = rec.subcategory.toLowerCase().includes(q);
        return matchesName || matchesSource || matchesTags || matchesSub;
      }

      return true;
    });
  }, [records, selectedPeriod, showSuperseded, selectedCategory, selectedStatus, searchQuery]);

  const handleDownload = (rec: BusinessRecordItem) => {
    const content = `MYCA BUSINESS RECORD - METADATA SUMMARY:\n\n` +
      `Record ID: ${rec.id}\n` +
      `Filename: ${rec.name}\n` +
      `Category: ${rec.category} (${rec.subcategory})\n` +
      `Period: ${rec.period.label} (${rec.period.startDate} to ${rec.period.endDate})\n` +
      `Account / Source: ${rec.accountSource}\n` +
      `Version: ${rec.version} (${rec.isCurrentVersion ? 'CURRENT' : 'SUPERSEDED'})\n` +
      `SHA-256 Digest: ${rec.sha256Hash || 'not available'}\n` +
      `Trust Level: ${rec.trustLevel}\n` +
      `Uploaded By: ${rec.uploadedByUserName} on ${rec.uploadDate}\n` +
      `Stored in: this browser (demonstration build; the file itself is not kept)\n` +
      `Extracted Metrics: ${JSON.stringify(rec.extractedSummary || {}, null, 2)}\n`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${rec.name}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const renderTrustBadge = (trust: DataTrustLevel) => {
    switch (trust) {
      case 'USER_PROVIDED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-blue-100 text-blue-800 border border-blue-200">
            User-Provided Record
          </span>
        );
      case 'SYSTEM_EXTRACTED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-purple-100 text-purple-800 border border-purple-200">
            System-Extracted Data
          </span>
        );
      case 'RECONCILED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-emerald-100 text-emerald-800 border border-emerald-200">
            Reconciled
          </span>
        );
      case 'VERIFIED_REVIEWED':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-teal-100 text-teal-800 border border-teal-200">
            Reviewed by You
          </span>
        );
      case 'CONFLICTING':
        return (
          <span className="px-2 py-0.5 rounded text-[10px] font-bold font-mono bg-rose-100 text-rose-800 border border-rose-200">
            Conflicting Data
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="space-y-4">
      {/* Category Filter Bar */}
      <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-2xs space-y-3">
        <ScrollArea className="flex items-center gap-1.5 pb-1">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
              selectedCategory === 'ALL'
                ? 'bg-slate-900 text-white shadow-2xs'
                : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            All Categories ({records.filter(r => r.isCurrentVersion).length})
          </button>

          {RECORD_CATEGORIES.map(cat => {
            const count = records.filter(r => r.category === cat.id && r.isCurrentVersion).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors ${
                  selectedCategory === cat.id
                    ? 'bg-slate-900 text-white shadow-2xs'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
              >
                <span>{cat.name}</span>
                {count > 0 && (
                  <span className="ml-1.5 px-1.5 py-0.2 rounded-full text-[10px] font-mono bg-slate-200 text-slate-700">
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </ScrollArea>

        {/* Filter Controls Row */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
          <div className="relative flex-1 max-w-md">
            <Search size={14} className="absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Search filename, bank, source or tags..."
              className="w-full pl-9 pr-3 py-1.5 rounded-lg border border-slate-300 text-xs focus:ring-2 focus:ring-indigo-500 bg-white"
            />
          </div>

          <div className="flex items-center gap-3 self-end sm:self-center">
            <label className="flex items-center gap-1.5 text-xs text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showSuperseded}
                onChange={e => setShowSuperseded(e.target.checked)}
                className="rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
              />
              <span>Include Superseded Versions</span>
            </label>

            <select
              value={selectedStatus}
              onChange={e => setSelectedStatus(e.target.value)}
              className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-700"
            >
              <option value="ALL">All Statuses</option>
              <option value="PROCESSED">Processed</option>
              <option value="RECONCILED">Reconciled</option>
              <option value="NEEDS_REVIEW">Needs Review</option>
              <option value="SUPERSEDED">Superseded</option>
            </select>
          </div>
        </div>
      </div>

      {/* Record Cards List */}
      {filteredRecords.length === 0 ? (
        <div className="p-8 text-center bg-white rounded-xl border border-slate-200 shadow-2xs space-y-3">
          <FileText size={32} className="text-slate-300 mx-auto" />
          <div>
            <h3 className="text-sm font-bold text-slate-800">No matching business records</h3>
            <p className="text-xs text-slate-500 mt-1">
              Upload records for {selectedPeriod.label} to populate compliance registers.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenUpload(selectedCategory !== 'ALL' ? (selectedCategory as RecordCategory) : undefined)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700"
          >
            <UploadCloud size={14} />
            <span>Upload Record Now</span>
          </button>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredRecords.map(rec => {
            const isSuperseded = rec.status === 'SUPERSEDED';

            return (
              <div
                key={rec.id}
                className={`bg-white rounded-xl border p-4 shadow-2xs transition-all ${
                  isSuperseded
                    ? 'border-slate-200 bg-slate-50/50 opacity-80'
                    : rec.status === 'NEEDS_REVIEW'
                    ? 'border-amber-300 ring-1 ring-amber-200'
                    : 'border-slate-200 hover:border-indigo-200'
                }`}
              >
                <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                  {/* Left Metadata */}
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      {renderTrustBadge(rec.trustLevel)}

                      <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-bold ${
                        isSuperseded
                          ? 'bg-slate-200 text-slate-600'
                          : 'bg-indigo-50 text-indigo-700 border border-indigo-200'
                      }`}>
                        v{rec.version} {rec.isCurrentVersion ? '(Current)' : '(Superseded)'}
                      </span>

                      <span className="text-xs font-semibold text-slate-600 font-mono">
                        {rec.period.label}
                      </span>

                      <span className="text-slate-300">•</span>
                      <span className="text-[11px] text-slate-500 font-medium">
                        {rec.subcategory}
                      </span>
                    </div>

                    <div className="flex items-start gap-2.5">
                      <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                        <FileText size={16} />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-slate-900 text-sm leading-snug [overflow-wrap:anywhere]">
                          {rec.name}
                        </h4>
                        <div className="flex items-center gap-3 text-xs text-slate-500 mt-0.5 flex-wrap">
                          <span>Source: <strong className="text-slate-800">{rec.accountSource}</strong></span>
                          <span>•</span>
                          <span>{rec.fileSizeFormatted} ({rec.format})</span>
                          {rec.sha256Hash && (
                            <>
                              <span>•</span>
                              <span className="font-mono text-[11px]" title={rec.sha256Hash}>SHA: {rec.sha256Hash.substring(0, 10)}…</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Extracted Summary Snippet */}
                    {rec.extractedSummary && (
                      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-100 grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px]">
                        {rec.extractedSummary.transactionCount !== undefined && (
                          <div>
                            <span className="text-slate-500 text-[10px]">Transactions:</span>
                            <div className="font-mono font-bold text-slate-800">
                              {rec.extractedSummary.transactionCount} entries
                            </div>
                          </div>
                        )}
                        {rec.extractedSummary.totalCredits !== undefined && (
                          <div>
                            <span className="text-slate-500 text-[10px]">Total Credits:</span>
                            <div className="font-mono font-bold text-emerald-700">
                              ₹{rec.extractedSummary.totalCredits.toLocaleString('en-IN')}
                            </div>
                          </div>
                        )}
                        {rec.extractedSummary.totalDebits !== undefined && (
                          <div>
                            <span className="text-slate-500 text-[10px]">Total Debits:</span>
                            <div className="font-mono font-bold text-rose-700">
                              ₹{rec.extractedSummary.totalDebits.toLocaleString('en-IN')}
                            </div>
                          </div>
                        )}
                        {rec.extractedSummary.totalInvoiceValue !== undefined && (
                          <div>
                            <span className="text-slate-500 text-[10px]">Invoice Total:</span>
                            <div className="font-mono font-bold text-indigo-700">
                              ₹{rec.extractedSummary.totalInvoiceValue.toLocaleString('en-IN')}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {rec.notes && (
                      <p className="text-[11px] text-amber-900 bg-amber-50/80 px-2.5 py-1 rounded border border-amber-200/60">
                        <strong>Note:</strong> {rec.notes}
                      </p>
                    )}

                    {/* Execution layer: extracted data + which compliances reuse this record */}
                    {!isSuperseded && (intelligenceByRecord || linksForRecord) && (() => {
                      const intel = intelligenceByRecord?.[rec.id];
                      const pending = intel?.fields.filter(f => f.status === 'NEEDS_CONFIRMATION').length ?? 0;
                      const used = Array.from(new Set((linksForRecord?.(rec.id) ?? []).map(l => l.complianceCode)));
                      return (
                        <div className="flex items-center gap-1.5 flex-wrap text-[10px]" data-testid="record-execution-chips">
                          {intel && (
                            <span className="px-1.5 py-0.5 rounded bg-indigo-50 border border-indigo-200 text-indigo-700 font-semibold">
                              {intel.fields.length} extracted value{intel.fields.length === 1 ? '' : 's'}
                            </span>
                          )}
                          {pending > 0 && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-100 border border-amber-300 text-amber-800 font-bold">{pending} to confirm</span>
                          )}
                          {used.length > 0 ? (
                            <span className="text-slate-500">Used by: <strong className="text-slate-700 font-mono">{used.join(', ')}</strong></span>
                          ) : (
                            <span className="text-slate-400">Not used by any compliance yet</span>
                          )}
                        </div>
                      );
                    })()}
                  </div>

                  {/* Right Actions */}
                  <div className="flex flex-wrap sm:flex-col items-center sm:items-end gap-2 shrink-0 pt-2 sm:pt-0">
                    <button
                      type="button"
                      onClick={() => handleDownload(rec)}
                      className="inline-flex h-8 items-center gap-1 rounded-lg bg-white/85 px-3 text-xs font-semibold text-slate-700 ring-1 ring-inset ring-slate-900/[0.12] transition-colors hover:bg-white"
                      title="Download metadata & verification receipt"
                    >
                      <Download size={13} />
                      <span>Download</span>
                    </button>

                    {onOpenIntelligence && !isSuperseded && (
                      <button
                        type="button"
                        onClick={() => onOpenIntelligence(rec.id)}
                        className="bg-indigo-50 hover:bg-indigo-100 text-indigo-800 ring-1 ring-inset ring-indigo-200/80 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
                        aria-label={`View extracted data and usage for ${rec.name}`}
                      >
                        <Layers size={13} />
                        <span>Extracted data & usage</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onViewAuditTrail(rec.id)}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600 hover:text-indigo-800"
                    >
                      <History size={12} />
                      <span>Audit History ({rec.auditTrailCount || 2})</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
