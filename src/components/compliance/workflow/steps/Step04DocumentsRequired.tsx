import React from 'react';
import { FolderOpen } from 'lucide-react';
import { ComplianceItem } from '../../../../types';
import { RequirementRow } from '../RequirementRow';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';

interface Props {
  item: ComplianceItem;
  data: WorkflowData;
  onNavigate?: (tab: 'business' | 'documents' | 'integrations') => void;
  onOpenUpload?: () => void;
}

export const Step04DocumentsRequired: React.FC<Props> = ({ item, data, onNavigate, onOpenUpload }) => {
  const checks = (data.evaluation?.requirements ?? []).filter(r => r.definition.kind === 'DOCUMENT');
  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0"><FolderOpen size={18} /></div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">4. What documents / records are required?</h3>
          <p className="text-xs text-slate-600 mt-1">Records are stored once in Business Records and reused across compliances — nothing here is copied.</p>
        </div>
      </div>

      {checks.length === 0 ? (
        <p className="text-xs text-slate-500 p-3 rounded-lg border border-dashed border-slate-300">This procedure lists no specific records to collect.</p>
      ) : (
        <ul className="space-y-2">{checks.map(c => <RequirementRow key={c.definition.id} check={c} data={data} mode="view" onNavigate={onNavigate} onOpenUpload={onOpenUpload} />)}</ul>
      )}

      {item.requiredDocuments.length > 0 && (
        <details className="text-xs text-slate-600">
          <summary className="cursor-pointer font-semibold text-slate-700">As listed in the official procedure</summary>
          <ul className="list-disc pl-5 mt-1.5 space-y-0.5">{item.requiredDocuments.map((x, i) => <li key={i}>{x}</li>)}</ul>
        </details>
      )}
    </div>
  );
};
