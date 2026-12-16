import React from 'react';
import { Archive, Brain, UserRound, FileSearch, HelpCircle, MapPin } from 'lucide-react';
import {
  ProvenanceKind,
  ProvenancedValue,
  SourceReference,
  resolveProvenanceKind,
  formatSourceReference,
  confidenceLevelOf
} from '../../types';

const META: Record<ProvenanceKind, { label: string; hint: string; className: string; icon: React.ElementType }> = {
  MYCA_HAS: { label: 'MyCA has', hint: 'Already stored in MyCA (your profile, a connected system, or a stored record).', className: 'bg-slate-100 text-slate-700 border-slate-200', icon: Archive },
  INFERRED: { label: 'Inferred by MyCA', hint: 'MyCA worked this out from other information. It is not stated anywhere directly.', className: 'bg-violet-50 text-violet-700 border-violet-200', icon: Brain },
  USER_SUPPLIED: { label: 'You supplied', hint: 'Entered by you.', className: 'bg-sky-50 text-sky-700 border-sky-200', icon: UserRound },
  EXTRACTED: { label: 'Extracted from record', hint: 'Read out of an uploaded document or accounting data.', className: 'bg-indigo-50 text-indigo-700 border-indigo-200', icon: FileSearch },
  NEEDS_CONFIRMATION: { label: 'Needs your confirmation', hint: 'Do not rely on this until you have confirmed it.', className: 'bg-amber-50 text-amber-800 border-amber-300', icon: HelpCircle }
};

export const PROVENANCE_LEGEND: ProvenanceKind[] = ['MYCA_HAS', 'INFERRED', 'USER_SUPPLIED', 'EXTRACTED', 'NEEDS_CONFIRMATION'];

export const ProvenanceBadge: React.FC<{ kind: ProvenanceKind; className?: string }> = ({ kind, className = '' }) => {
  const m = META[kind];
  const Icon = m.icon;
  return (
    <span
      title={m.hint}
      className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border text-[10px] font-semibold whitespace-nowrap ${m.className} ${className}`}
    >
      <Icon size={10} aria-hidden="true" />
      <span>{m.label}</span>
    </span>
  );
};

/** One-line key so users learn what the five labels mean. */
export const ProvenanceLegend: React.FC = () => (
  <div className="flex flex-wrap items-center gap-1.5 text-[10px] text-slate-500">
    <span className="font-semibold uppercase tracking-wide mr-1">Where information comes from:</span>
    {PROVENANCE_LEGEND.map(k => <ProvenanceBadge key={k} kind={k} />)}
  </div>
);

export const SourceRefLine: React.FC<{ reference?: SourceReference; className?: string }> = ({ reference, className = '' }) => {
  const text = formatSourceReference(reference);
  if (!text) return null;
  return (
    <span className={`inline-flex max-w-full min-w-0 items-start gap-1 text-[10px] text-slate-500 font-mono leading-snug ${className}`}>
      <MapPin size={10} className="shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
      <span className="min-w-0 [overflow-wrap:anywhere]">{text}</span>
    </span>
  );
};

export const ConfidenceMeter: React.FC<{ confidence: number }> = ({ confidence }) => {
  const level = confidenceLevelOf(confidence);
  const color = level === 'HIGH' ? 'bg-emerald-500' : level === 'MEDIUM' ? 'bg-amber-500' : 'bg-rose-500';
  const text = level === 'HIGH' ? 'text-emerald-700' : level === 'MEDIUM' ? 'text-amber-700' : 'text-rose-700';
  return (
    <span className="inline-flex items-center gap-1.5" title={`Extraction confidence ${Math.round(confidence * 100)}%`}>
      <span className="w-14 h-1.5 rounded-full bg-slate-200 overflow-hidden" aria-hidden="true">
        <span className={`block h-full ${color}`} style={{ width: `${Math.round(confidence * 100)}%` }} />
      </span>
      <span className={`text-[10px] font-mono font-bold ${text}`}>{Math.round(confidence * 100)}% {level.toLowerCase()}</span>
    </span>
  );
};

/** A labelled value with its provenance, confidence and source reference. */
export const ProvenancedValueView: React.FC<{ value: ProvenancedValue }> = ({ value }) => (
  <div className="space-y-1">
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs font-semibold text-slate-900 break-words">{value.value}</span>
      <ProvenanceBadge kind={resolveProvenanceKind(value)} />
      {value.confidence !== undefined && <ConfidenceMeter confidence={value.confidence} />}
    </div>
    {value.inferenceBasis && <p className="text-[10px] text-slate-500 leading-snug">Why: {value.inferenceBasis}</p>}
    <SourceRefLine reference={value.reference} />
  </div>
);
