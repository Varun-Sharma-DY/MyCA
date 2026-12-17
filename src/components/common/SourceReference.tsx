import React, { useState } from 'react';
import { BookOpen, ExternalLink, Info } from 'lucide-react';
import { ComplianceSource } from '../../types';
import { Collapse } from '../ui/Collapse';

interface SourceReferenceProps {
  source: ComplianceSource;
  compact?: boolean;
}

export const SourceReference: React.FC<SourceReferenceProps> = ({ source, compact = false }) => {
  const [expanded, setExpanded] = useState(false);

  if (compact) {
    return (
      <span
        className="inline-flex min-w-0 max-w-[60%] items-center gap-1.5 text-[11.5px] font-medium text-slate-500"
        title={`${source.actName} — ${source.sectionOrRule}`}
      >
        <BookOpen size={12} className="shrink-0 text-slate-400" aria-hidden="true" />
        <span className="truncate"><span className="sr-only">Legal basis: </span>{source.sectionOrRule}</span>
      </span>
    );
  }

  return (
    <div className="rounded-xl bg-slate-900/[0.035] p-3 text-xs text-slate-700 ring-1 ring-slate-900/[0.06]">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 font-semibold text-slate-900">
          <BookOpen size={14} className="text-indigo-600 shrink-0" />
          <span>Statutory Authority & Official Citation</span>
        </div>
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          aria-expanded={expanded}
          className="shrink-0 font-semibold text-indigo-700 hover:text-indigo-900"
        >
          {expanded ? 'Hide detail' : 'View legal context'}
        </button>
      </div>

      <div className="mt-1 text-[12px] text-slate-600">
        {source.actName} — <span className="font-semibold text-slate-800">{source.sectionOrRule}</span>
      </div>

      <Collapse open={expanded}>
        <div className="mt-2 pt-2 border-t border-slate-200 text-slate-600 space-y-1">
          <p className="leading-relaxed">{source.summary}</p>
          {source.officialGazetteRef && (
            <p className="text-[11px] text-slate-500">
              Gazette Ref: {source.officialGazetteRef}
            </p>
          )}
        </div>
      </Collapse>
    </div>
  );
};
