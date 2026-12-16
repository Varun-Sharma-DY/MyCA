import React, { useState } from 'react';
import { RecordAuditEvent } from '../../types';
import { 
  History, 
  ShieldCheck, 
  Hash, 
  Clock, 
  User, 
  FileText, 
  AlertTriangle, 
  CheckCircle2,
  Filter,
  Layers
} from 'lucide-react';

interface AuditTrailTabProps {
  events: RecordAuditEvent[];
  filterRecordId?: string;
  onClearFilter?: () => void;
}

export const AuditTrailTab: React.FC<AuditTrailTabProps> = ({
  events,
  filterRecordId,
  onClearFilter
}) => {
  const [selectedEventType, setSelectedEventType] = useState<string>('ALL');

  const filteredEvents = events.filter(e => {
    if (filterRecordId && e.recordId !== filterRecordId) {
      return false;
    }
    if (selectedEventType !== 'ALL' && e.eventType !== selectedEventType) {
      return false;
    }
    return true;
  });

  const renderBadge = (type: RecordAuditEvent['eventType']) => {
    switch (type) {
      case 'RECORD_UPLOADED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-100 text-blue-800">RECORD UPLOADED</span>;
      case 'USER_ACCURACY_CONFIRMED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800">ACCURACY CONFIRMED</span>;
      case 'EXTRACTION_COMPLETED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-100 text-purple-800">PARSED & EXTRACTED</span>;
      case 'NEW_VERSION_SUPERSEDED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-800">VERSION SUPERSEDED</span>;
      case 'TRANSACTION_RECLASSIFIED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-teal-100 text-teal-800">RECLASSIFIED</span>;
      case 'DISCREPANCY_FLAGGED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-100 text-rose-800">DISCREPANCY FLAGGED</span>;
      case 'SCHEDULE_UPDATED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-200 text-slate-800">SCHEDULE MODIFIED</span>;
      case 'FIELD_CONFIRMED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800">FIELD CONFIRMED</span>;
      case 'FIELD_CORRECTED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-100 text-amber-800">FIELD CORRECTED</span>;
      case 'FIELD_REJECTED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-100 text-rose-800">FIELD REJECTED</span>;
      case 'DISCREPANCY_RESOLVED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-indigo-100 text-indigo-800">DECISION RECORDED</span>;
      case 'RECORD_LINKED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-sky-100 text-sky-800">RECORD LINKED</span>;
      case 'COMPLETION_RECORDED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-100 text-emerald-800">COMPLETION (USER-RECORDED)</span>;
      case 'ESCALATION_PREPARED':
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-purple-100 text-purple-800">ASSISTANCE PACKAGE PREPARED</span>;
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-slate-100 text-slate-700">{type}</span>;
    }
  };

  return (
    <div className="space-y-4 text-xs">
      {/* Header & Filter Bar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <History size={18} className="text-indigo-600 shrink-0" />
          <div>
            <h3 className="font-bold text-slate-900 text-sm">
              Immutable Statutory Audit Trail
            </h3>
            <p className="text-slate-500 text-[11px]">
              Every document ingestion, version supersede, classification change, and legal confirmation is cryptographically recorded.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {filterRecordId && (
            <div className="flex items-center gap-1.5 px-2 py-1 rounded bg-indigo-50 border border-indigo-200 text-indigo-700 text-[11px]">
              <span>Filtered to single record</span>
              {onClearFilter && (
                <button
                  type="button"
                  onClick={onClearFilter}
                  className="font-bold hover:text-indigo-900 underline ml-1"
                >
                  Clear
                </button>
              )}
            </div>
          )}

          <select
            value={selectedEventType}
            onChange={e => setSelectedEventType(e.target.value)}
            className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs bg-white text-slate-700 font-medium"
          >
            <option value="ALL">All Event Types ({events.length})</option>
            <option value="RECORD_UPLOADED">Uploads</option>
            <option value="USER_ACCURACY_CONFIRMED">Confirmations</option>
            <option value="NEW_VERSION_SUPERSEDED">Version Supersedes</option>
            <option value="TRANSACTION_RECLASSIFIED">Reclassifications</option>
            <option value="DISCREPANCY_FLAGGED">Discrepancies</option>
            <option value="SCHEDULE_UPDATED">Schedule</option>
            <option value="FIELD_CONFIRMED">Field confirmations</option>
            <option value="FIELD_CORRECTED">Field corrections</option>
            <option value="DISCREPANCY_RESOLVED">Decisions on discrepancies</option>
            <option value="RECORD_LINKED">Record links</option>
            <option value="COMPLETION_RECORDED">Completions recorded</option>
            <option value="ESCALATION_PREPARED">Professional assistance</option>
          </select>
        </div>
      </div>

      {/* Events Timeline */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-2xs p-4 sm:p-6 space-y-4">
        {filteredEvents.length === 0 ? (
          <div className="py-8 text-center text-slate-500">
            No audit events recorded for this selection.
          </div>
        ) : (
          <div className="relative pl-6 space-y-6 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
            {filteredEvents.map(ev => (
              <div key={ev.id} className="relative group">
                {/* Dot */}
                <div className="absolute -left-6 top-1 w-3.5 h-3.5 rounded-full bg-white border-2 border-indigo-600 group-hover:scale-110 transition-transform shadow-2xs" />

                <div className="bg-slate-50/60 p-3.5 rounded-xl border border-slate-200 space-y-2 hover:border-slate-300 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      {renderBadge(ev.eventType)}
                      {ev.versionNumber && (
                        <span className="font-mono text-[10px] text-slate-500 font-bold bg-white px-1.5 py-0.2 rounded border border-slate-200">
                          v{ev.versionNumber}
                        </span>
                      )}
                      {ev.recordName && (
                        <span className="font-semibold text-slate-800 truncate max-w-xs">
                          {ev.recordName}
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-2 text-slate-400 font-mono text-[11px] shrink-0">
                      <Clock size={12} />
                      <span>{new Date(ev.timestamp).toLocaleString('en-IN')}</span>
                    </div>
                  </div>

                  <p className="text-slate-700 text-xs leading-relaxed font-medium">
                    {ev.details}
                  </p>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-200/60 text-[11px] text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <User size={12} className="text-slate-400" />
                      <span>Actor: <strong className="text-slate-700">{ev.userFullName}</strong></span>
                    </div>

                    {ev.metadataHash && (
                      <div className="flex min-w-0 items-center gap-1 font-mono text-[10.5px] text-slate-500" title={ev.metadataHash}>
                        <Hash size={11} className="shrink-0 text-indigo-500" aria-hidden="true" />
                        <span className="truncate">SHA: {ev.metadataHash}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
