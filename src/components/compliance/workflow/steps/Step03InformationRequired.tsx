import React from 'react';
import { ClipboardList } from 'lucide-react';
import { ComplianceItem, resolveProvenanceKind, ProvenanceKind } from '../../../../types';
import { ProvenanceBadge, ProvenanceLegend } from '../../../common/ProvenanceBadge';
import { RequirementRow } from '../RequirementRow';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';

export const Step03InformationRequired: React.FC<{ item: ComplianceItem; data: WorkflowData }> = ({ item, data }) => {
  const checks = (data.evaluation?.requirements ?? []).filter(r => r.definition.kind === 'INFORMATION');

  const counts: Partial<Record<ProvenanceKind, number>> = {};
  const missing = checks.filter(c => !c.value).length;
  checks.forEach(c => { if (c.value) { const k = resolveProvenanceKind(c.value); counts[k] = (counts[k] ?? 0) + 1; } });

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0"><ClipboardList size={18} /></div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">3. What information is required?</h3>
          <p className="text-xs text-slate-600 mt-1">Each item shows whether MyCA has it, inferred it, extracted it from a record, or needs you to supply or confirm it.</p>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-1.5 text-[11px]" aria-label="Summary by source">
        {(Object.keys(counts) as ProvenanceKind[]).map(k => (
          <span key={k} className="inline-flex items-center gap-1"><ProvenanceBadge kind={k} /><span className="font-mono font-bold text-slate-600">{counts[k]}</span></span>
        ))}
        {missing > 0 && <span className="px-1.5 py-0.5 rounded border border-rose-200 bg-rose-50 text-rose-700 font-semibold text-[10px]">Not available: {missing}</span>}
      </div>

      {data.isLoading && !data.evaluation ? (
        <p className="text-xs text-slate-400">Checking your records…</p>
      ) : (
        <ul className="space-y-2">{checks.map(c => <RequirementRow key={c.definition.id} check={c} data={data} mode="view" />)}</ul>
      )}

      {item.requiredInformation.length > 0 && (
        <details className="text-xs text-slate-600">
          <summary className="cursor-pointer font-semibold text-slate-700">As listed in the official procedure</summary>
          <ul className="list-disc pl-5 mt-1.5 space-y-0.5">{item.requiredInformation.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </details>
      )}
      <ProvenanceLegend />
    </div>
  );
};
