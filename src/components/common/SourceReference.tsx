import React, { useState } from 'react';
import { BookOpen, ExternalLink, Info } from 'lucide-react';
import { ComplianceSource } from '../../types';

interface SourceReferenceProps {
  source: ComplianceSource;
  compact?: boolean;
}

export const SourceReference: React.FC<SourceReferenceProps> = ({ source, compact = false }) => {
  const [expanded, setExpanded] = useState(false);

  if (compact) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-slate-500 font-mono bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
        <BookOpen size={11} className="text-slate-400" />
        <span>{source.sectionOrRule}</span>
      </span>
    );
  }

  return (
    <div className="rounded-lg border border-slate-200 bg-slate-50/70 p-3 text-xs text-slate-700">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-semibold text-slate-900">
          <BookOpen size={14} className="text-indigo-600 shrink-0" />
          <span>Statutory Authority & Official Citation</span>
        </div>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="text-indigo-600 hover:text-indigo-800 font-medium"
        >
          {expanded ? 'Hide detail' : 'View legal context'}
        </button>
      </div>

      <div className="mt-1 font-mono text-[11px] text-slate-600">
        {source.actName} — <span className="font-semibold text-slate-800">{source.sectionOrRule}</span>
      </div>

      {expanded && (
        <div className="mt-2 pt-2 border-t border-slate-200 text-slate-600 space-y-1">
          <p className="leading-relaxed">{source.summary}</p>
          {source.officialGazetteRef && (
            <p className="text-[10px] text-slate-400">
              Gazette Ref: {source.officialGazetteRef}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
