import React, { useEffect, useState } from 'react';
import { ComplianceItem, FilingSubmissionPayload, WorkflowCompletionRecord } from '../types';
import { WORKFLOW_LAST_STAGE_INDEX } from '../constants/complianceWorkflow';
import { workflowExecutionService } from '../services/workflowExecutionService';
import type { WorkflowData } from './useWorkflowData';

/**
 * Owns stage navigation and the "record the action" form for the 10-step guided
 * workflow. Every hook is called unconditionally (React's rules of hooks); the
 * caller guards on `item` in its render, mirroring how Modal.tsx guards on `isOpen`.
 */
export function useComplianceWorkflow(
  item: ComplianceItem | null,
  onSubmitFiling: (payload: FilingSubmissionPayload) => Promise<void>,
  onClose: () => void,
  data: WorkflowData
) {
  const [currentStage, setCurrentStage] = useState<number>(0);
  const [activeProcedureStepIdx, setActiveProcedureStepIdx] = useState<number>(0);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // "Record the action" form
  const [filingDate, setFilingDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [acknowledgementNumber, setAcknowledgementNumber] = useState<string>('');
  const [challanNumber, setChallanNumber] = useState<string>('');
  const [challanAmount, setChallanAmount] = useState<string>('');
  const [notes, setNotes] = useState<string>('');
  const [attested, setAttested] = useState<boolean>(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [savedCompletion, setSavedCompletion] = useState<WorkflowCompletionRecord | null>(null);

  // A different compliance means a fresh workflow, not the previous one's last step.
  useEffect(() => {
    setCurrentStage(0);
    setActiveProcedureStepIdx(0);
    setAcknowledgementNumber('');
    setChallanNumber('');
    setChallanAmount('');
    setNotes('');
    setAttested(false);
    setFormError(null);
    setSavedCompletion(null);
    setFilingDate(new Date().toISOString().split('T')[0]);
  }, [item?.id]);

  const handleNext = () => setCurrentStage(s => (s < WORKFLOW_LAST_STAGE_INDEX ? s + 1 : s));
  const handlePrev = () => setCurrentStage(s => (s > 0 ? s - 1 : s));
  const goToStage = (n: number) => setCurrentStage(Math.max(0, Math.min(WORKFLOW_LAST_STAGE_INDEX, n)));

  /** Step 9 → 10: validates the form before evidence selection. */
  const handleContinueToEvidence = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!filingDate) { setFormError('Enter the date you completed the action.'); return; }
    if (!acknowledgementNumber.trim()) {
      setFormError('Please enter the official Acknowledgement / ARN / BSR reference number.');
      return;
    }
    if (!attested) {
      setFormError('Please confirm that you completed this action yourself — MyCA does not submit anything on your behalf.');
      return;
    }
    setFormError(null);
    setCurrentStage(WORKFLOW_LAST_STAGE_INDEX);
  };

  /** Step 10: stores the completion, period, reference and evidence. MyCA submits nothing. */
  const handleSaveCompletion = async () => {
    if (!item) return;
    setFormError(null);
    setIsSubmitting(true);
    try {
      const evidenceRecords = data.records.filter(r => data.draft?.evidenceRecordIds.includes(r.id));
      const completion = await workflowExecutionService.saveCompletion({
        item,
        businessId: data.business?.id ?? item.businessId,
        userName: data.userName,
        completedOn: filingDate,
        referenceNumber: acknowledgementNumber,
        challanNumber,
        amountPaid: challanAmount ? parseFloat(challanAmount) : undefined,
        notes,
        evidenceRecords
      });
      await onSubmitFiling({
        complianceId: item.id,
        filingDate,
        acknowledgementNumber: acknowledgementNumber.trim(),
        challanNumber: challanNumber.trim() || undefined,
        challanAmount: challanAmount ? parseFloat(challanAmount) : undefined,
        supportingDocumentIds: evidenceRecords.map(r => r.id),
        notes: notes.trim() || undefined
      });
      setSavedCompletion(completion);
      data.setCompletion(completion);
      await data.reload();
    } catch (err: any) {
      setFormError(err?.message || 'Failed to store the completion record');
    } finally {
      setIsSubmitting(false);
    }
  };

  const procedureStep = item ? (item.workflowSteps[activeProcedureStepIdx] || item.workflowSteps[0]) : undefined;

  return {
    currentStage,
    goToStage,
    activeProcedureStepIdx,
    setActiveProcedureStepIdx,
    isSubmitting,
    filingDate,
    setFilingDate,
    acknowledgementNumber,
    setAcknowledgementNumber,
    challanNumber,
    setChallanNumber,
    challanAmount,
    setChallanAmount,
    notes,
    setNotes,
    attested,
    setAttested,
    formError,
    savedCompletion,
    handleNext,
    handlePrev,
    handleContinueToEvidence,
    handleSaveCompletion,
    procedureStep,
    onClose
  };
}

export type UseComplianceWorkflowResult = ReturnType<typeof useComplianceWorkflow>;
