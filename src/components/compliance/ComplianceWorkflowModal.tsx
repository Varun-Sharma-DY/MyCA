import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Modal } from '../common/Modal';
import { StatusBadge } from '../common/StatusBadge';
import { ComplianceItem, FilingSubmissionPayload } from '../../types';
import { useComplianceWorkflow } from '../../hooks/useComplianceWorkflow';
import { useWorkflowData } from '../../hooks/useWorkflowData';
import { WorkflowProgressTracker } from './workflow/WorkflowProgressTracker';
import { WorkflowStepperFooter } from './workflow/WorkflowStepperFooter';
import { ProfessionalAssistancePanel, ProfessionalAssistanceModal } from './workflow/ProfessionalAssistance';
import { Step01WhatIsThis } from './workflow/steps/Step01WhatIsThis';
import { Step02WhyApplies } from './workflow/steps/Step02WhyApplies';
import { Step03InformationRequired } from './workflow/steps/Step03InformationRequired';
import { Step04DocumentsRequired } from './workflow/steps/Step04DocumentsRequired';
import { Step05AvailableData } from './workflow/steps/Step05AvailableData';
import { Step06GapsAndConflicts } from './workflow/steps/Step06GapsAndConflicts';
import { Step07PrepareReview } from './workflow/steps/Step07PrepareReview';
import { Step08Destination } from './workflow/steps/Step08Destination';
import { Step09RecordAction } from './workflow/steps/Step09RecordAction';
import { Step10StoreEvidence } from './workflow/steps/Step10StoreEvidence';

type NavTarget = 'business' | 'documents' | 'integrations';

interface ComplianceWorkflowModalProps {
  item: ComplianceItem | null;
  isOpen: boolean;
  onClose: () => void;
  onSubmitFiling: (payload: FilingSubmissionPayload) => Promise<void>;
  /** Lets a step send the user to Business Profile / Business Records / Accounting Software. */
  onNavigateToTab?: (tab: NavTarget) => void;
  onOpenUpload?: () => void;
}

export const ComplianceWorkflowModal: React.FC<ComplianceWorkflowModalProps> = ({
  item,
  isOpen,
  onClose,
  onSubmitFiling,
  onNavigateToTab,
  onOpenUpload
}) => {
  // Hooks are always called, regardless of whether `item` is present yet —
  // React does not allow calling hooks conditionally. The `!item` guard below
  // (mirroring how Modal.tsx itself guards on `isOpen`) happens after.
  const data = useWorkflowData(item, isOpen);
  const workflow = useComplianceWorkflow(item, onSubmitFiling, onClose, data);
  const [assistanceOpen, setAssistanceOpen] = useState(false);
  const reduce = useReducedMotion();
  const prevStage = useRef(workflow.currentStage);
  const direction = workflow.currentStage >= prevStage.current ? 1 : -1;
  useEffect(() => { prevStage.current = workflow.currentStage; }, [workflow.currentStage]);
  const bodyRef = useRef<HTMLDivElement>(null);
  // Each stage starts at its top, so the new content is never half-scrolled.
  // Done once the old stage has left, so it never jumps while fading out.
  const resetScroll = () => {
    const scroller = bodyRef.current?.closest('.overflow-y-auto');
    if (scroller) scroller.scrollTop = 0;
  };

  if (!item) return null;

  const stage = workflow.currentStage;
  const assessment = data.assessment;
  const navigate = onNavigateToTab ? (tab: NavTarget) => { onClose(); onNavigateToTab(tab); } : undefined;
  const showTopAssistance = assessment && assessment.level !== 'NOT_NEEDED' && (stage === 0 || stage === 7);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      maxWidth="3xl"
      id={`workflow-modal-${item.id}`}
      footer={
        <WorkflowStepperFooter
          currentStage={stage}
          onPrev={workflow.handlePrev}
          onNext={workflow.handleNext}
          hideNext={stage === 8}
        />
      }
    >
      <div ref={bodyRef} className="flex flex-col space-y-5">
        {/* Header */}
        <div className="flex flex-col justify-between gap-3 border-b border-slate-900/[0.07] pb-4 sm:flex-row sm:items-start">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <span className="rounded-md bg-slate-900/[0.06] px-1.5 py-0.5 font-mono text-xs font-bold text-slate-800">
                {item.code}
              </span>
              <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                {item.category.replace('_', ' ')} · {item.frequency}
              </span>
              <StatusBadge status={item.status} size="sm" />
            </div>
            <h2 className="font-display text-xl font-semibold leading-snug text-slate-900 sm:text-2xl">{item.name}</h2>
          </div>

          <div className="shrink-0 sm:text-right">
            <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-500">Statutory authority</span>
            <span className="text-[13px] font-semibold text-slate-800">{item.statutoryAuthority}</span>
          </div>
        </div>

        {/* Progress */}
        <WorkflowProgressTracker currentStage={stage} onGoToStage={workflow.goToStage} />

        {showTopAssistance && (
          <ProfessionalAssistancePanel assessment={assessment} request={data.escalationRequest} onOpen={() => setAssistanceOpen(true)} />
        )}

        {/* Stage content: slides in the direction of travel */}
        <div className="min-h-[300px]">
          <AnimatePresence mode="wait" initial={false} onExitComplete={resetScroll}>
          <motion.div
            key={stage}
            initial={reduce ? { opacity: 0 } : { opacity: 0, x: 18 * direction }}
            animate={{ opacity: 1, x: 0, transition: { duration: 0.22, ease: [0.22, 1, 0.36, 1] } }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, x: -12 * direction, transition: { duration: 0.12 } }}
          >
            {stage === 0 && <Step01WhatIsThis item={item} />}
            {stage === 1 && <Step02WhyApplies item={item} data={data} />}
            {stage === 2 && <Step03InformationRequired item={item} data={data} />}
            {stage === 3 && <Step04DocumentsRequired item={item} data={data} onNavigate={navigate} onOpenUpload={onOpenUpload} />}
            {stage === 4 && <Step05AvailableData item={item} data={data} onNavigate={navigate} />}
            {stage === 5 && <Step06GapsAndConflicts item={item} data={data} onNavigate={navigate} onOpenAssistance={() => setAssistanceOpen(true)} />}
            {stage === 6 && <Step07PrepareReview item={item} data={data} onNavigate={navigate} onOpenUpload={onOpenUpload} />}
            {stage === 7 && workflow.procedureStep && (
              <Step08Destination
                item={item}
                activeProcedureStepIdx={workflow.activeProcedureStepIdx}
                onSelectProcedureStep={workflow.setActiveProcedureStepIdx}
                procedureStep={workflow.procedureStep}
              />
            )}
            {stage === 8 && <Step09RecordAction item={item} data={data} workflow={workflow} />}
            {stage === 9 && <Step10StoreEvidence item={item} data={data} workflow={workflow} />}
          </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {assessment && (
        <ProfessionalAssistanceModal isOpen={assistanceOpen} onClose={() => setAssistanceOpen(false)} item={item} data={data} />
      )}
    </Modal>
  );
};
