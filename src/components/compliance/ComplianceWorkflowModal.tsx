import React, { useState } from 'react';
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
    >
      <div className="flex flex-col space-y-5">
        {/* Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="font-mono text-xs font-bold text-slate-800 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                {item.code}
              </span>
              <span className="text-xs uppercase font-semibold text-slate-500">
                {item.category} • {item.frequency}
              </span>
              <StatusBadge status={item.status} size="sm" />
            </div>
            <h2 className="text-lg font-bold text-slate-900">{item.name}</h2>
          </div>

          <div className="text-right sm:self-center">
            <span className="text-xs text-slate-500 block">Statutory Authority</span>
            <span className="text-xs font-semibold text-slate-800">{item.statutoryAuthority}</span>
          </div>
        </div>

        {/* Guided Workflow Progress Tracker */}
        <WorkflowProgressTracker currentStage={stage} />

        {showTopAssistance && (
          <ProfessionalAssistancePanel assessment={assessment} request={data.escalationRequest} onOpen={() => setAssistanceOpen(true)} />
        )}

        {/* Dynamic Workflow Stage View Container */}
        <div className="bg-slate-50/70 border border-slate-200 rounded-xl p-5 min-h-[300px] flex flex-col justify-between">
          <div>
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
          </div>

          <WorkflowStepperFooter
            currentStage={stage}
            onPrev={workflow.handlePrev}
            onNext={workflow.handleNext}
            hideNext={stage === 8}
          />
        </div>
      </div>

      {assessment && (
        <ProfessionalAssistanceModal isOpen={assistanceOpen} onClose={() => setAssistanceOpen(false)} item={item} data={data} />
      )}
    </Modal>
  );
};
