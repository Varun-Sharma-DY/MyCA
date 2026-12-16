import React from 'react';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  CheckCircle2, 
  Clock, 
  Tag, 
  ShieldCheck,
  Building
} from 'lucide-react';
import { DocumentRecord } from '../../types';

interface DocumentCardProps {
  document: DocumentRecord;
  onView: (doc: DocumentRecord) => void;
  onDownload: (doc: DocumentRecord) => void;
}

export const DocumentCard: React.FC<DocumentCardProps> = ({ document, onView, onDownload }) => {
  return (
    <div
      className="p-4 rounded-xl border border-slate-200 bg-white hover:border-slate-300 transition-all shadow-xs flex flex-col justify-between"
      id={`document-card-${document.id}`}
    >
      <div>
        {/* Top Header */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-700 flex items-center justify-center shrink-0 border border-indigo-100">
            <FileText size={18} />
          </div>
          <div className="flex items-center gap-1.5">
            {document.status === 'VERIFIED' ? (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                <CheckCircle2 size={11} className="text-emerald-600" />
                <span>CA Verified</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                <Clock size={11} className="text-amber-600" />
                <span>Verification Pending</span>
              </span>
            )}
          </div>
        </div>

        {/* File Name */}
        <h4 className="text-xs sm:text-sm font-bold text-slate-900 mb-1 leading-snug break-words">
          {document.name}
        </h4>

        {/* Metadata info */}
        <div className="space-y-1 text-[11px] text-slate-500 mb-3">
          <div className="flex items-center justify-between">
            <span>Type:</span>
            <span className="font-semibold text-slate-700 font-mono text-[10px]">
              {document.type.replace('_', ' ')}
            </span>
          </div>

          {document.associatedComplianceName && (
            <div className="flex items-center justify-between">
              <span>Procedure:</span>
              <span className="font-semibold text-indigo-700 truncate max-w-[150px]">
                {document.associatedComplianceName}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between">
            <span>Uploaded:</span>
            <span>{document.uploadDate} • {document.fileSizeFormatted}</span>
          </div>

          <div className="flex items-center justify-between">
            <span>Uploaded By:</span>
            <span className="text-slate-700 font-medium">{document.uploadedByUserName}</span>
          </div>
        </div>

        {/* Tags */}
        {document.tags.length > 0 && (
          <div className="flex flex-wrap gap-1 mb-3">
            {document.tags.map((t, idx) => (
              <span
                key={idx}
                className="text-[9px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-mono"
              >
                {t}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="pt-2 border-t border-slate-100 flex items-center justify-between gap-2">
        <span className="text-[10px] font-mono text-slate-400 truncate max-w-[120px]">
          {document.storageRefKey.split('/').pop()}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onView(document)}
            className="p-1.5 rounded-lg text-slate-600 hover:text-indigo-600 hover:bg-slate-100 transition-colors"
            title="Inspect metadata & cloud storage pointer"
          >
            <ExternalLink size={14} />
          </button>
          <button
            type="button"
            onClick={() => onDownload(document)}
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors"
          >
            <Download size={12} />
            <span>Download</span>
          </button>
        </div>
      </div>
    </div>
  );
};
