import React, { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { WORKFLOW_STAGE_TITLES } from '../../../constants/complianceWorkflow';
import { SPRING } from '../../ui/motionTokens';

interface WorkflowProgressTrackerProps {
  currentStage: number;
  /** Lets the user jump back to a stage they have already passed. */
  onGoToStage?: (stage: number) => void;
}

const stripNumber = (title: string) => title.replace(/^\d+\.\s*/, '');

/**
 * Ten-stage progress: a segmented bar where passed stages are filled (and
 * can be revisited), the current one fills in, and upcoming ones stay quiet.
 */
export const WorkflowProgressTracker: React.FC<WorkflowProgressTrackerProps> = ({ currentStage, onGoToStage }) => {
  const total = WORKFLOW_STAGE_TITLES.length;
  const reduce = useReducedMotion();
  // Fill forwards left to right; going back, the passed segments empty right to left.
  const from = useRef(currentStage);
  const start = from.current;
  useEffect(() => { from.current = currentStage; }, [currentStage]);
  const forward = currentStage >= start;
  return (
    <nav aria-label="Workflow progress">
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <p className="text-[13px] font-bold text-slate-900">
          <span className="text-indigo-700">Stage {currentStage + 1} of {total}</span>
          <span className="mx-1.5 text-slate-300" aria-hidden="true">/</span>
          <span>{stripNumber(WORKFLOW_STAGE_TITLES[currentStage])}</span>
        </p>
        <p className="hidden text-[11.5px] font-medium tabular-nums text-slate-500 sm:block">
          {currentStage === total - 1 ? 'Final stage' : `Next: ${stripNumber(WORKFLOW_STAGE_TITLES[currentStage + 1])}`}
        </p>
      </div>

      <ol className="flex gap-1">
        {WORKFLOW_STAGE_TITLES.map((title, idx) => {
          const done = idx < currentStage;
          const active = idx === currentStage;
          const label = `Stage ${idx + 1}: ${stripNumber(title)}${done ? ' (completed)' : active ? ' (current)' : ''}`;
          const bar = (
            <span className="relative block h-1.5 w-full overflow-hidden rounded-full bg-slate-900/[0.08]">
              <motion.span
                className="absolute inset-0 origin-left rounded-full bg-gradient-to-r from-indigo-600 to-indigo-500"
                initial={false}
                animate={{ scaleX: done || active ? 1 : 0 }}
                transition={reduce ? { duration: 0 } : { ...SPRING.trailing, delay: Math.max(0, forward ? idx - start : start - idx) * 0.025 }}
              />
            </span>
          );
          return (
            <li key={title} className="flex-1">
              {done && onGoToStage ? (
                <button
                  type="button"
                  onClick={() => onGoToStage(idx)}
                  className="group block w-full rounded-full py-1.5"
                  aria-label={`Go back to ${label}`}
                  title={stripNumber(title)}
                >
                  <span className="block transition-transform group-hover:scale-y-150">{bar}</span>
                </button>
              ) : (
                <span className="block py-1.5" aria-current={active ? 'step' : undefined} aria-label={label} title={stripNumber(title)}>
                  {bar}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
};
