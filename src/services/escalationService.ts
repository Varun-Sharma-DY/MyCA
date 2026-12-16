import {
  Business,
  ComplianceItem,
  EscalationAssessment,
  EscalationLevel,
  EscalationReason,
  EscalationRequest,
  ReconciliationDiscrepancy,
  WorkflowEvaluation,
  isOpenDiscrepancy
} from '../types';
import { executionRepository } from '../repositories/executionRepository';
import { recordsService } from './recordsService';
import { requirePermission } from './authorization';

const { getStorage, setStorage, STORAGE_KEYS } = executionRepository;

/** Open conflicts at or above this value warrant a professional's view on how to treat them. */
export const CONFLICT_ESCALATION_AMOUNT = 100000;

export const ESCALATION_TRIGGER_LABEL: Record<EscalationReason['trigger'], string> = {
  PROFESSIONAL_JUDGMENT: 'Professional judgment',
  CERTIFICATION: 'Certification',
  REPRESENTATION: 'Representation before an authority',
  LITIGATION: 'Possible proceedings',
  COMPLEX_NOTICE: 'Government notice',
  UNSUPPORTED: 'Outside MyCA guidance'
};

const REQUIRED_TRIGGERS: EscalationReason['trigger'][] = ['CERTIFICATION', 'REPRESENTATION', 'COMPLEX_NOTICE', 'UNSUPPORTED'];

const levelOf = (reasons: EscalationReason[]): EscalationLevel => {
  if (reasons.length === 0) return 'NOT_NEEDED';
  return reasons.some(r => REQUIRED_TRIGGERS.includes(r.trigger)) ? 'REQUIRED' : 'RECOMMENDED';
};

const classifyStepReason = (text: string): EscalationReason['trigger'] => {
  if (/certif|audit|auditor/i.test(text)) return 'CERTIFICATION';
  if (/formal communication|authority|represent|proceeding/i.test(text)) return 'REPRESENTATION';
  return 'PROFESSIONAL_JUDGMENT';
};

export interface EscalationContext {
  item: ComplianceItem;
  business: Business | null;
  evaluation: WorkflowEvaluation;
  discrepancies: ReconciliationDiscrepancy[];
  records: { id: string; name: string }[];
}

/**
 * Decides whether professional help is warranted, and why. Most obligations
 * come out NOT_NEEDED — escalation is only raised for judgment, certification,
 * representation, possible proceedings, notices, or things outside MyCA's
 * guidance. Pure.
 */
export function assessEscalation(ctx: EscalationContext): EscalationAssessment {
  const { item, evaluation, discrepancies } = ctx;
  const reasons: EscalationReason[] = [];

  // Steps of the procedure that themselves say a professional is involved.
  for (const step of item.workflowSteps.filter(s => s.requiresProfessionalAssistance)) {
    const why = step.professionalAssistanceReason ?? 'This step involves professional judgment.';
    reasons.push({ trigger: classifyStepReason(why), title: step.title, detail: why });
  }

  // Notices.
  if (/ASMT|DRC|SCN|NOTICE/i.test(item.code) || /notice/i.test(item.name)) {
    reasons.push({
      trigger: 'COMPLEX_NOTICE',
      title: 'This is a reply to a government notice',
      detail: 'What you say to the department can be relied on later. Whether to accept, pay or dispute each point is outside what MyCA can advise.'
    });
  }
  if (item.workflowSteps.some(s => (s.warnings ?? []).some(w => /show-cause|adjudicat|penalty proceedings|appeal/i.test(w)))) {
    reasons.push({
      trigger: 'LITIGATION',
      title: 'Could progress to formal proceedings',
      detail: 'If the reply is not accepted, the matter can move to a show-cause notice and adjudication.'
    });
  }

  // Large unresolved conflicts feeding this compliance.
  const bigConflicts = discrepancies.filter(d =>
    isOpenDiscrepancy(d) && d.relatedComplianceIds.includes(item.id) && (d.amount ?? 0) >= CONFLICT_ESCALATION_AMOUNT
  );
  if (bigConflicts.length) {
    reasons.push({
      trigger: 'PROFESSIONAL_JUDGMENT',
      title: `${bigConflicts.length} large unresolved discrepanc${bigConflicts.length === 1 ? 'y' : 'ies'}`,
      detail: `${bigConflicts.map(d => d.title).join('; ')}. How to treat these in the return is a judgment call.`
    });
  }

  if (item.category === 'OTHER') {
    reasons.push({ trigger: 'UNSUPPORTED', title: 'Outside MyCA\'s supported guidance', detail: 'MyCA has no verified procedure for this obligation category.' });
  }

  // De-duplicate identical titles.
  const unique = reasons.filter((r, i) => reasons.findIndex(x => x.title === r.title) === i);
  const level = levelOf(unique);

  const availableInformation = evaluation.requirements
    .filter(r => r.value && (r.status === 'AVAILABLE' || r.status === 'NEEDS_CONFIRMATION' || r.status === 'CONFLICTING'))
    .map(r => `${r.definition.label}: ${r.value!.value}${r.status === 'NEEDS_CONFIRMATION' ? ' (unconfirmed)' : ''}`);

  const reviewerChecklist = [
    'The requirement values above, and where each one came from',
    ...(unique.some(r => r.trigger === 'CERTIFICATION') ? ['Whether the figures are ready for you to certify or sign off'] : []),
    ...(unique.some(r => r.trigger === 'COMPLEX_NOTICE') ? ['The notice as received, and each point the department has raised', 'Your explanation for each point, and the records that support it'] : []),
    ...(unique.some(r => r.trigger === 'LITIGATION') ? ['Whether an accept / pay / dispute position is sensible before replying'] : []),
    ...(discrepancies.some(d => isOpenDiscrepancy(d) && d.relatedComplianceIds.includes(item.id)) ? ['Each open discrepancy, and how it should be treated'] : []),
    'The records linked to this compliance (listed below)'
  ];

  return {
    level,
    reasons: unique,
    availableInformation,
    availableRecords: ctx.records,
    unresolved: evaluation.gaps.map(g => `${g.title} — ${g.detail}`),
    reviewerChecklist,
    procedure: { code: item.code, name: item.name, authority: item.statutoryAuthority }
  };
}

/** Plain-text handoff package. Nothing is sent anywhere — the user shares it themselves. */
export function buildHandoffSummary(a: EscalationAssessment, item: ComplianceItem, business: Business | null, note?: string): string {
  const lines: string[] = [
    `PROFESSIONAL REVIEW REQUEST — prepared in MyCA (not sent anywhere)`,
    ``,
    `Business: ${business?.legalName ?? '—'}${business?.registrations.pan ? ` (PAN ${business.registrations.pan})` : ''}`,
    `Compliance: ${a.procedure.code} — ${a.procedure.name}`,
    `Authority: ${a.procedure.authority}`,
    `Due: ${item.dueDate}${item.relevantPeriod ? ` · Period: ${item.relevantPeriod.label}` : ''}`,
    `Assistance level: ${a.level === 'REQUIRED' ? 'Recommended as required' : a.level === 'RECOMMENDED' ? 'Recommended' : 'Optional review'}`,
    ``,
    `WHY A PROFESSIONAL MAY BE NEEDED`,
    ...(a.reasons.length ? a.reasons.map(r => `- ${r.title}: ${r.detail}`) : ['- No specific trigger; the user asked for an optional review.']),
    ``,
    `INFORMATION MYCA HOLDS`,
    ...(a.availableInformation.length ? a.availableInformation.map(x => `- ${x}`) : ['- None yet']),
    ``,
    `RECORDS AVAILABLE`,
    ...(a.availableRecords.length ? a.availableRecords.map(r => `- ${r.name}`) : ['- None linked']),
    ``,
    `STILL UNRESOLVED`,
    ...(a.unresolved.length ? a.unresolved.map(x => `- ${x}`) : ['- Nothing flagged']),
    ``,
    `FOR THE PROFESSIONAL TO REVIEW`,
    ...a.reviewerChecklist.map(x => `- ${x}`),
    ...(note?.trim() ? [``, `NOTE FROM THE BUSINESS`, note.trim()] : []),
    ``,
    `MyCA prepared this summary from the information above. It has not verified it with any authority and does not file anything on the business's behalf.`
  ];
  return lines.join('\n');
}

export const escalationService = {
  getRequests(businessId?: string): EscalationRequest[] {
    const all = getStorage<EscalationRequest[]>(STORAGE_KEYS.ESCALATION_REQUESTS, []);
    return businessId ? all.filter(r => r.businessId === businessId) : all;
  },

  getRequestFor(complianceId: string): EscalationRequest | undefined {
    return this.getRequests().find(r => r.complianceId === complianceId);
  },

  async prepareRequest(input: { item: ComplianceItem; business: Business | null; assessment: EscalationAssessment; userName: string; userNote?: string }): Promise<EscalationRequest> {
    const { item, business, assessment } = input;
    requirePermission('compliance.escalate');
    const req: EscalationRequest = {
      id: `esc_${item.id}_${Date.now()}`,
      businessId: business?.id ?? item.businessId,
      complianceId: item.id,
      createdAt: new Date().toISOString(),
      createdBy: input.userName,
      status: 'PREPARED',
      level: assessment.level,
      summary: buildHandoffSummary(assessment, item, business, input.userNote),
      userNote: input.userNote?.trim() || undefined
    };
    const all = this.getRequests();
    setStorage(STORAGE_KEYS.ESCALATION_REQUESTS, [req, ...all.filter(r => r.complianceId !== item.id)]);
    await recordsService.appendAuditEvent({
      businessId: req.businessId,
      eventType: 'ESCALATION_PREPARED',
      userFullName: input.userName,
      details: `Prepared a professional-review package for ${item.code}. Nothing was sent by MyCA.`
    });
    return req;
  },

  /** The user attests they passed it on. MyCA cannot verify delivery. */
  markShared(requestId: string, professionalName: string): EscalationRequest | undefined {
    const all = this.getRequests();
    const updated = all.map(r => r.id === requestId ? { ...r, status: 'SHARED_BY_USER' as const, professionalName: professionalName.trim() || undefined, sharedAt: new Date().toISOString() } : r);
    setStorage(STORAGE_KEYS.ESCALATION_REQUESTS, updated);
    return updated.find(r => r.id === requestId);
  }
};
