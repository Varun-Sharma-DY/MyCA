import type {
  Business,
  GovernmentNotice,
  NoticeAttachment,
  NoticeAttachmentKind,
  NoticeExplanation,
  NoticeStatus,
  NoticeTimelineEntry,
  NoticeTimelineType
} from '../types';
import { noticesRepository } from '../repositories/noticesRepository';
import { requirePermission } from './authorization';
import { auditService } from './auditService';
import { getSessionActor, requireSessionActor } from './sessionActor';
import { explainNotice, NOTICE_EXPLANATION_DISCLAIMER } from './noticeExplanationService';
import {
  NOTICE_AUTHORITY_LABEL,
  NOTICE_CATEGORY_LABEL,
  NOTICE_STATUS_LABEL,
  NoticeInput,
  getNoticeDeadline,
  validateNoticeInput,
  validateTransition
} from './noticeLogic';
import { newId } from '../utils/ids';

const entity = (n: GovernmentNotice) => ({ type: 'NOTICE' as const, id: n.id, label: `${n.referenceNumber}: ${n.title}` });
const CONTEXT = 'Notices Center';

function entry(type: NoticeTimelineType, text: string, extra: Partial<NoticeTimelineEntry> = {}): NoticeTimelineEntry {
  return { id: newId('tl'), type, text, at: new Date().toISOString(), by: requireSessionActor().name, ...extra };
}

async function load(id: string): Promise<GovernmentNotice> {
  const n = await noticesRepository.getById(id);
  if (!n) throw new Error('Notice not found.');
  return n;
}

async function commit(n: GovernmentNotice): Promise<GovernmentNotice> {
  const saved = { ...n, updatedAt: new Date().toISOString() };
  await noticesRepository.save(saved);
  return saved;
}

export class NoticeValidationError extends Error {
  fieldErrors: Record<string, string>;
  constructor(fieldErrors: Record<string, string>) {
    super('Please fix the highlighted fields.');
    this.name = 'NoticeValidationError';
    this.fieldErrors = fieldErrors;
  }
}

export const noticeService = {
  async list(businessId: string): Promise<GovernmentNotice[]> {
    requirePermission('notices.view');
    return noticesRepository.listByBusiness(businessId);
  },

  async create(businessId: string, input: NoticeInput, firstDocument?: { name: string; sizeLabel?: string; format?: string; recordId?: string }): Promise<GovernmentNotice> {
    requirePermission('notices.manage');
    const errors = validateNoticeInput(input);
    if (Object.keys(errors).length) throw new NoticeValidationError(errors);

    const actor = requireSessionActor();
    const now = new Date().toISOString();
    const attachments: NoticeAttachment[] = firstDocument
      ? [{ id: newId('att'), kind: 'NOTICE_COPY', ...firstDocument, addedBy: actor.name, addedAt: now }]
      : [];
    const notice: GovernmentNotice = {
      id: newId('ntc'),
      businessId,
      ...input,
      referenceNumber: input.referenceNumber.trim(),
      title: input.title.trim(),
      summary: input.summary.trim(),
      status: 'NEW',
      attachments,
      timeline: [entry('CREATED', 'Notice recorded.')],
      createdBy: actor.name,
      createdAt: now,
      updatedAt: now
    };
    await noticesRepository.save(notice);
    await auditService.recordQuietly({
      businessId,
      action: 'NOTICE_RECORDED',
      entity: entity(notice),
      summary: `Recorded ${NOTICE_AUTHORITY_LABEL[notice.authority]} ${NOTICE_CATEGORY_LABEL[notice.category].toLowerCase()} ${notice.referenceNumber}.`,
      previousValue: null,
      newValue: { status: notice.status, responseDeadline: notice.responseDeadline ?? null, documents: attachments.length },
      context: CONTEXT
    });
    return notice;
  },

  /** Edits the descriptive fields. Every changed field is logged with its previous value. */
  async updateDetails(id: string, patch: Partial<NoticeInput>): Promise<GovernmentNotice> {
    requirePermission('notices.manage');
    const before = await load(id);
    const merged = { ...before, ...patch } as GovernmentNotice;
    const errors = validateNoticeInput({
      referenceNumber: merged.referenceNumber, authority: merged.authority, category: merged.category, title: merged.title,
      noticeDate: merged.noticeDate, receivedDate: merged.receivedDate, responseDeadline: merged.responseDeadline,
      amountInvolved: merged.amountInvolved, summary: merged.summary
    });
    if (Object.keys(errors).length) throw new NoticeValidationError(errors);

    const keys = (Object.keys(patch) as (keyof NoticeInput)[]).filter(k => before[k] !== merged[k]);
    if (keys.length === 0) return before;

    const timeline = [...before.timeline];
    if (keys.includes('responseDeadline')) {
      timeline.push(entry('DEADLINE_CHANGED', `Response deadline changed from ${before.responseDeadline ?? 'none'} to ${merged.responseDeadline ?? 'none'}.`));
    }
    const saved = await commit({ ...merged, timeline });
    await auditService.recordQuietly({
      businessId: saved.businessId,
      action: 'NOTICE_UPDATED',
      entity: entity(saved),
      summary: `Updated ${keys.join(', ')}.`,
      previousValue: Object.fromEntries(keys.map(k => [k, (before[k] ?? null) as string | number | null])),
      newValue: Object.fromEntries(keys.map(k => [k, (saved[k] ?? null) as string | number | null])),
      context: CONTEXT
    });
    return saved;
  },

  async changeStatus(id: string, to: NoticeStatus, input: { note?: string; responseDate?: string; responseReference?: string }): Promise<GovernmentNotice> {
    requirePermission('notices.manage');
    const before = await load(id);
    const problem = validateTransition(before.status, to, input);
    if (problem) throw new Error(problem);

    const text = to === 'RESPONDED'
      ? `${input.note!.trim()} (Response sent ${input.responseDate}, reference ${input.responseReference!.trim()}. Recorded by you; MyCA did not submit it.)`
      : input.note?.trim() || `Status changed to ${NOTICE_STATUS_LABEL[to]}.`;

    const next: GovernmentNotice = {
      ...before,
      status: to,
      timeline: [...before.timeline, entry('STATUS_CHANGE', text, { fromStatus: before.status, toStatus: to })]
    };
    if (to === 'RESPONDED') {
      next.responseRecordedAt = input.responseDate;
      next.responseReference = input.responseReference!.trim();
    }
    if (to === 'CLOSED') next.closedReason = input.note!.trim();
    if (before.status === 'CLOSED') next.closedReason = undefined;

    const saved = await commit(next);
    await auditService.recordQuietly({
      businessId: saved.businessId,
      action: 'NOTICE_STATUS_CHANGED',
      entity: entity(saved),
      summary: `Status ${NOTICE_STATUS_LABEL[before.status]} → ${NOTICE_STATUS_LABEL[to]}.`,
      previousValue: { status: before.status, responseRecordedAt: before.responseRecordedAt ?? null },
      newValue: { status: to, responseRecordedAt: saved.responseRecordedAt ?? null, responseReference: saved.responseReference ?? null, note: input.note?.trim() ?? null },
      context: CONTEXT
    });
    return saved;
  },

  /** Adds a document. Documents are never removed; a replacement points at the one it supersedes. */
  async addAttachment(id: string, doc: { kind: NoticeAttachmentKind; name: string; sizeLabel?: string; format?: string; recordId?: string; supersedesId?: string; note?: string }): Promise<GovernmentNotice> {
    requirePermission('notices.manage');
    if (!doc.name.trim()) throw new Error('Choose a file or a stored record to attach.');
    const before = await load(id);
    if (doc.supersedesId && !before.attachments.some(a => a.id === doc.supersedesId)) throw new Error('The document being replaced was not found.');

    const attachment: NoticeAttachment = { id: newId('att'), ...doc, name: doc.name.trim(), addedBy: requireSessionActor().name, addedAt: new Date().toISOString() };
    const saved = await commit({
      ...before,
      attachments: [...before.attachments, attachment],
      timeline: [...before.timeline, entry('DOCUMENT_ADDED', `${doc.supersedesId ? 'Replaced a document with' : 'Added'} ${attachment.name}.`)]
    });
    await auditService.recordQuietly({
      businessId: saved.businessId,
      action: 'NOTICE_DOCUMENT_ADDED',
      entity: entity(saved),
      summary: `${doc.supersedesId ? 'Replaced' : 'Added'} document "${attachment.name}" (${attachment.kind.replace(/_/g, ' ').toLowerCase()}).`,
      previousValue: doc.supersedesId ? before.attachments.find(a => a.id === doc.supersedesId)?.name ?? null : null,
      newValue: attachment.name,
      context: CONTEXT
    });
    return saved;
  },

  async addTimelineEntry(id: string, type: 'NOTE' | 'ACTION_TAKEN', text: string): Promise<GovernmentNotice> {
    requirePermission('notices.manage');
    if (!text.trim()) throw new Error('Write something first.');
    const before = await load(id);
    const saved = await commit({ ...before, timeline: [...before.timeline, entry(type, text.trim())] });
    await auditService.recordQuietly({
      businessId: saved.businessId,
      action: 'NOTICE_NOTE_ADDED',
      entity: entity(saved),
      summary: type === 'ACTION_TAKEN' ? 'Recorded an action taken.' : 'Added a note.',
      previousValue: null,
      newValue: text.trim(),
      context: CONTEXT
    });
    return saved;
  },

  explain(notice: GovernmentNotice, ctx: Parameters<typeof explainNotice>[1] = {}): NoticeExplanation {
    return explainNotice(notice, ctx);
  },

  /**
   * Prepares a plain-text package for a professional. Nothing is sent: MyCA has no channel to
   * any professional or authority, so the user copies or downloads it and shares it themselves.
   */
  buildHandoffText(notice: GovernmentNotice, business: Pick<Business, 'legalName' | 'registrations'> | null, explanation: NoticeExplanation): string {
    const deadline = getNoticeDeadline(notice);
    const lines = [
      `NOTICE HANDOFF PACKAGE. Prepared by MyCA on ${new Date().toLocaleDateString('en-IN')}. Not sent anywhere.`,
      '',
      `Business: ${business?.legalName ?? 'n/a'}`,
      `Notice: ${notice.referenceNumber}. ${notice.title}`,
      `Authority: ${NOTICE_AUTHORITY_LABEL[notice.authority]} · ${NOTICE_CATEGORY_LABEL[notice.category]}`,
      `Notice date: ${notice.noticeDate}${notice.receivedDate ? ` · received ${notice.receivedDate}` : ''}`,
      `Response deadline: ${notice.responseDeadline ?? 'not recorded'} (${deadline.headline})`,
      notice.periodLabel ? `Period: ${notice.periodLabel}` : '',
      notice.amountInvolved !== undefined ? `Amount involved: ₹${notice.amountInvolved.toLocaleString('en-IN')}` : '',
      `Current status: ${NOTICE_STATUS_LABEL[notice.status]}`,
      '',
      'What the notice says (recorded by the business, not verified by MyCA):',
      notice.summary,
      '',
      'Documents on file:',
      ...(notice.attachments.length ? notice.attachments.map(a => `- ${a.name} (${a.kind.replace(/_/g, ' ').toLowerCase()}, added ${a.addedAt.slice(0, 10)})`) : ['- none yet']),
      '',
      'Notes and actions so far:',
      ...(notice.timeline.length ? notice.timeline.map(t => `- ${t.at.slice(0, 10)} ${t.by}: ${t.text}`) : ['- none']),
      '',
      ...(explanation.factsUsed.length ? ['Facts from MyCA:', ...explanation.factsUsed.map(f => `- ${f}`), ''] : []),
      'Why a professional may help:',
      ...explanation.professional.reasons.map(r => `- ${r}`),
      '',
      NOTICE_EXPLANATION_DISCLAIMER
    ];
    return lines.filter((l, i) => l !== '' || lines[i - 1] !== '').join('\n');
  },

  async recordHandoff(id: string, kind: 'PREPARED' | 'SHARED', note?: string): Promise<GovernmentNotice> {
    requirePermission('notices.manage');
    const before = await load(id);
    const text = kind === 'PREPARED'
      ? 'Prepared a handoff package for a professional. Not sent by MyCA.'
      : `Marked as shared with a professional by you${note?.trim() ? `: ${note.trim()}` : ''}. MyCA did not send it.`;
    const saved = await commit({ ...before, timeline: [...before.timeline, entry(kind === 'PREPARED' ? 'HANDOFF_PREPARED' : 'HANDOFF_SHARED', text)] });
    await auditService.recordQuietly({
      businessId: saved.businessId,
      action: 'NOTICE_HANDOFF_PREPARED',
      entity: entity(saved),
      summary: text,
      previousValue: null,
      newValue: kind,
      context: CONTEXT
    });
    return saved;
  },

  /** Whether the signed-in actor could change this notice; the UI uses it to show or hide controls. */
  canManage(): boolean {
    const a = getSessionActor();
    return !!a;
  }
};
