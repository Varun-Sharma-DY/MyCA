import React from 'react';
import { WORKFLOW_STAGE_TITLES } from '../../../constants/complianceWorkflow';

interface WorkflowProgressTrackerProps {
  currentStage: number;
}

export const WorkflowProgressTracker: React.FC<WorkflowProgressTrackerProps> = ({ currentStage }) => {
  return (
    <div>
      <div className="flex items-center justify-between text-xs text-slate-600 mb-2">
        <span className="font-semibold text-indigo-700">
          {WORKFLOW_STAGE_TITLES[currentStage]}
        </span>
        <span className="font-mono text-[11px] text-slate-400">
          Stage {currentStage + 1} of {WORKFLOW_STAGE_TITLES.length}
        </span>
      </div>

      <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden flex">
        {WORKFLOW_STAGE_TITLES.map((_, idx) => (
          <div
            key={idx}
            className={`h-full flex-1 border-r border-white/50 transition-colors ${
              idx <= currentStage ? 'bg-indigo-600' : 'bg-slate-200'
            }`}
          />
        ))}
      </div>
    </div>
  );
};
