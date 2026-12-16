import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WORKFLOW_LAST_STAGE_INDEX } from '../../../constants/complianceWorkflow';

interface WorkflowStepperFooterProps {
  currentStage: number;
  onPrev: () => void;
  onNext: () => void;
  /** Hidden where a step has its own validated "continue" action (recording the completion). */
  hideNext?: boolean;
}

export const WorkflowStepperFooter: React.FC<WorkflowStepperFooterProps> = ({ currentStage, onPrev, onNext, hideNext }) => {
  return (
    <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-200">
      <button
        type="button"
        onClick={onPrev}
        disabled={currentStage === 0}
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
          currentStage === 0
            ? 'opacity-40 cursor-not-allowed text-slate-400'
            : 'text-slate-700 hover:bg-slate-100'
        }`}
      >
        <ArrowLeft size={13} />
        <span>Previous</span>
      </button>

      {currentStage < WORKFLOW_LAST_STAGE_INDEX && !hideNext && (
        <button
          type="button"
          onClick={onNext}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs transition-colors"
        >
          <span>Continue</span>
          <ArrowRight size={13} />
        </button>
      )}
    </div>
  );
};
