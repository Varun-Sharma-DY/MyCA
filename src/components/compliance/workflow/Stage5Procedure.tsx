import React from 'react';
import { ExternalLink, ShieldAlert } from 'lucide-react';
import { ComplianceItem, WorkflowStep } from '../../../types';

interface Stage5ProcedureProps {
  item: ComplianceItem;
  activeProcedureStepIdx: number;
  onSelectProcedureStep: (idx: number) => void;
  procedureStep: WorkflowStep;
}

export const Stage5Procedure: React.FC<Stage5ProcedureProps> = ({
  item,
  activeProcedureStepIdx,
  onSelectProcedureStep,
  procedureStep
}) => {
  return (
    <div className="space-y-4 animate-in fade-in duration-150">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-sm font-bold text-slate-900">6. Complete the procedure steps</h3>
          <p className="text-xs text-slate-600 mt-0.5">
            Step {activeProcedureStepIdx + 1} of {item.workflowSteps.length}: {procedureStep.title}
          </p>
        </div>

        {/* Sub-step selector */}
        <div className="flex items-center gap-1">
          {item.workflowSteps.map((step, idx) => (
            <button
              key={idx}
              type="button"
              aria-current={activeProcedureStepIdx === idx ? 'step' : undefined}
              onClick={() => onSelectProcedureStep(idx)}
              className={`w-6 h-6 rounded text-xs font-mono font-semibold transition-colors ${
                activeProcedureStepIdx === idx
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-200 text-slate-700 hover:bg-slate-300'
              }`}
            >
              {step.stepNumber}
            </button>
          ))}
        </div>
      </div>

      <div className="p-4 rounded-xl bg-white border border-slate-200 space-y-3 text-xs">
        <div>
          <h4 className="font-bold text-slate-900 text-sm">{procedureStep.title}</h4>
          <p className="text-slate-600 mt-1 leading-relaxed">{procedureStep.description}</p>
        </div>

        {procedureStep.requiresProfessionalAssistance && (
          <div className="p-3 rounded-lg bg-purple-50 border border-purple-200 text-purple-950 flex items-start gap-2">
            <ShieldAlert size={16} className="text-purple-600 shrink-0 mt-0.5" />
            <div>
              <span className="font-bold block">Professional Assistance May Be Required for this Step</span>
              <p className="text-[11px] text-purple-900 mt-0.5 leading-relaxed">
                {procedureStep.professionalAssistanceReason || 'Statutory audit certification requires signature by a practicing Chartered Accountant.'}
              </p>
            </div>
          </div>
        )}

        {procedureStep.warnings && procedureStep.warnings.length > 0 && (
          <div className="p-3 rounded-lg bg-rose-50 border border-rose-200 text-rose-900 text-[11px] space-y-1">
            <strong className="block text-rose-950">Statutory Warnings:</strong>
            {procedureStep.warnings.map((w, widx) => (
              <p key={widx}>• {w}</p>
            ))}
          </div>
        )}

        {procedureStep.portalActionLink && (
          <div className="pt-2">
            <a
              href={procedureStep.portalActionLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-50 text-indigo-700 hover:bg-indigo-100 font-semibold text-xs transition-colors border border-indigo-200"
            >
              <span>{procedureStep.portalActionLink.name}</span>
              <ExternalLink size={12} />
            </a>
          </div>
        )}
      </div>
    </div>
  );
};
