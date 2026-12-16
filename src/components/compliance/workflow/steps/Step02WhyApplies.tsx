import React from 'react';
import { Building, CheckCircle2 } from 'lucide-react';
import { ComplianceItem } from '../../../../types';
import { ProvenanceBadge, ProvenanceLegend } from '../../../common/ProvenanceBadge';
import { getEvidenceForCompliance } from '../../../../services/complianceEngine';
import type { WorkflowData } from '../../../../hooks/useWorkflowData';

export const Step02WhyApplies: React.FC<{ item: ComplianceItem; data: WorkflowData }> = ({ item, data }) => {
  const evidence = getEvidenceForCompliance(item, data.business ?? undefined);
  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
          <Building size={18} />
        </div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">2. Why does it apply to your business?</h3>
          <p className="text-xs text-slate-600 mt-1 leading-relaxed">MyCA reached this conclusion from the facts below. Check that they are still true for your business.</p>
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white border border-indigo-200 text-xs space-y-3">
        <div className="flex items-start gap-2.5">
          <CheckCircle2 size={16} className="text-indigo-600 shrink-0 mt-0.5" />
          <div className="space-y-1">
            <div className="flex items-center gap-2 flex-wrap">
              <h4 className="font-bold text-slate-900">Applicability conclusion</h4>
              <ProvenanceBadge kind="INFERRED" />
            </div>
            <p className="text-slate-600 leading-relaxed">{item.reasonApplicable}</p>
            <p className="text-[10px] text-slate-500">Basis: MyCA’s applicability rules applied to the facts below, against {item.officialSource.actName} — {item.officialSource.sectionOrRule}. This is a rules-based conclusion, not legal advice.</p>
          </div>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block mb-1.5">Facts from your Business Profile</span>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
            {evidence.businessFacts.map(f => (
              <div key={f.label} className="p-2 rounded-lg bg-slate-50 border border-slate-200 space-y-1">
                <span className="text-[10px] text-slate-500 block uppercase">{f.label}</span>
                <span className="text-slate-900 font-semibold break-words">{f.value}</span>
                <ProvenanceBadge kind="MYCA_HAS" />
              </div>
            ))}
          </div>
        </div>
      </div>

      <ProvenanceLegend />
    </div>
  );
};
