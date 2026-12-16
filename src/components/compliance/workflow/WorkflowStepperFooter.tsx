import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { WORKFLOW_LAST_STAGE_INDEX, WORKFLOW_STAGE_TITLES } from '../../../constants/complianceWorkflow';
import { Button } from '../../ui/Button';

interface WorkflowStepperFooterProps {
  currentStage: number;
  onPrev: () => void;
  onNext: () => void;
  /** Hidden where a step has its own validated "continue" action (recording the completion). */
  hideNext?: boolean;
}

const stripNumber = (title: string) => title.replace(/^\d+\.\s*/, '');

/**
 * Previous on the left, Continue on the right, in the same place on every
 * stage. Continue names the stage it leads to.
 */
export const WorkflowStepperFooter: React.FC<WorkflowStepperFooterProps> = ({ currentStage, onPrev, onNext, hideNext }) => {
  const showNext = currentStage < WORKFLOW_LAST_STAGE_INDEX && !hideNext;
  return (
    <div className="flex items-center justify-between gap-3">
      <Button
        variant="ghost"
        onClick={onPrev}
        disabled={currentStage === 0}
        leadingIcon={<ArrowLeft size={15} aria-hidden="true" />}
      >
        Previous
      </Button>

      {showNext ? (
        <Button
          variant="primary"
          onClick={onNext}
          trailingIcon={<ArrowRight size={15} aria-hidden="true" />}
          aria-label={`Continue to ${stripNumber(WORKFLOW_STAGE_TITLES[currentStage + 1])}`}
        >
          <span>Continue</span>
          <span className="hidden font-medium text-indigo-100 sm:inline">{` · ${stripNumber(WORKFLOW_STAGE_TITLES[currentStage + 1])}`}</span>
        </Button>
      ) : (
        <span className="text-xs text-slate-500">
          {currentStage === WORKFLOW_LAST_STAGE_INDEX ? 'Store the completion below to finish.' : 'Complete the form above to continue.'}
        </span>
      )}
    </div>
  );
};
