import React from 'react';
import { ExternalLink, Landmark, ShieldAlert } from 'lucide-react';
import { ComplianceItem, WorkflowStep } from '../../../../types';
import { Stage5Procedure } from '../Stage5Procedure';

interface Props {
  item: ComplianceItem;
  activeProcedureStepIdx: number;
  onSelectProcedureStep: (idx: number) => void;
  procedureStep: WorkflowStep;
}

export const Step08Destination: React.FC<Props> = ({ item, activeProcedureStepIdx, onSelectProcedureStep, procedureStep }) => {
  const portals = item.workflowSteps
    .map(s => s.portalActionLink)
    .filter((p): p is NonNullable<typeof p> => !!p)
    .filter((p, i, arr) => arr.findIndex(x => x.url === p.url) === i);

  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0"><Landmark size={18} /></div>
        <div>
          <h3 className="text-sm font-bold text-slate-900">8. Where the action is taken</h3>
          <p className="text-xs text-slate-600 mt-1">Follow the procedure steps below, then complete the action yourself on the official site or with your bank.</p>
        </div>
      </div>

      <div className="p-3 rounded-lg bg-slate-100/80 border border-slate-200 text-xs text-slate-700 flex items-start gap-2 leading-relaxed" role="note">
        <ShieldAlert size={14} className="text-slate-500 shrink-0 mt-0.5" />
        <span><strong>MyCA does not file or submit this.</strong> It has no live connection to these portals. You act on the official destination, then come back to record what you did.</span>
      </div>

      <Stage5Procedure item={item} activeProcedureStepIdx={activeProcedureStepIdx} onSelectProcedureStep={onSelectProcedureStep} procedureStep={procedureStep} />

      <div className="p-4 rounded-xl bg-white border border-slate-200 text-xs space-y-2">
        <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wide block">Official destination</span>
        <p className="text-slate-700">Authority: <strong className="text-slate-900">{item.statutoryAuthority}</strong></p>
        {portals.length ? (
          <ul className="space-y-1.5">
            {portals.map(p => (
              <li key={p.url}>
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white font-semibold shadow-2xs">
                  <span>{p.name}</span><ExternalLink size={12} />
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="text-slate-500">This procedure lists no portal link. Complete it through the authority named above.</p>
        )}
      </div>
    </div>
  );
};
