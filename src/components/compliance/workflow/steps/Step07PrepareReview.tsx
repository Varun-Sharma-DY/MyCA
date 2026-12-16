import React from 'react';
import { PenLine } from 'lucide-react';
import { ComplianceItem } from '../../../../types';
import { ProvenanceLegend } from '../../../common/ProvenanceBadge';
import { RequirementRow } from '../RequirementRow';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';

interface Props {
  item: ComplianceItem;
  data: WorkflowData;
  onNavigate?: (tab: 'business' | 'documents' | 'integrations') => void;
  onOpenUpload?: () => void;
}

export const Step07PrepareReview: React.FC<Props> = ({ data, onNavigate, onOpenUpload }) => {
  const checks = data.evaluation?.requirements ?? [];
  const ready = checks.filter(c => c.status === 'AVAILABLE').length;
  const infos = checks.filter(c => c.definition.kind === 'INFORMATION');
  const docs = checks.filter(c => c.definition.kind === 'DOCUMENT');

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0"><PenLine size={18} /></div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">7. Prepare and review the information</h3>
          <p className="text-xs text-slate-600 mt-1">Confirm what MyCA inferred or extracted, correct anything wrong, and supply what is missing. Your entries are labelled as yours.</p>
        </div>
      </div>

      <p className="text-xs font-semibold text-slate-700" role="status">{ready} of {checks.length} items ready</p>

      <section className="space-y-2" aria-label="Information">
        <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Information</h4>
        <ul className="space-y-2">{infos.map(c => <RequirementRow key={c.definition.id} check={c} data={data} mode="edit" onNavigate={onNavigate} onOpenUpload={onOpenUpload} />)}</ul>
      </section>

      {docs.length > 0 && (
        <section className="space-y-2" aria-label="Records">
          <h4 className="text-[11px] font-bold text-slate-500 uppercase tracking-wide">Records</h4>
          <ul className="space-y-2">{docs.map(c => <RequirementRow key={c.definition.id} check={c} data={data} mode="edit" onNavigate={onNavigate} onOpenUpload={onOpenUpload} />)}</ul>
        </section>
      )}

      <p className="text-[10px] text-slate-400">Drafts are saved in this browser so you can return to them.</p>
      <ProvenanceLegend />
    </div>
  );
};
