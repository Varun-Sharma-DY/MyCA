import { describe, it, expect } from 'vitest';
import {
  allowedTransitions,
  getNoticeDeadline,
  summarizeNotices,
  sortByUrgency,
  transitionRequirements,
  validateNoticeInput,
  validateTransition
} from './noticeLogic';
import { explainNotice, NOTICE_EXPLANATION_DISCLAIMER } from './noticeExplanationService';
import { SAMPLE_NOTICES } from '../api/mockData/sampleNotices';
import { SAMPLE_COMPLIANCES } from '../api/mockData/sampleCompliances';
import type { GovernmentNotice } from '../types';

const TODAY = new Date('2025-05-09T00:00:00Z');
const notice = (over: Partial<GovernmentNotice>): GovernmentNotice => ({ ...SAMPLE_NOTICES[0], ...over });

describe('notice deadlines', () => {
  it('reports overdue, today, soon and upcoming with days', () => {
    expect(getNoticeDeadline(notice({ responseDeadline: '2025-05-01' }), TODAY)).toMatchObject({ state: 'OVERDUE', daysRemaining: -8 });
    expect(getNoticeDeadline(notice({ responseDeadline: '2025-05-09' }), TODAY).state).toBe('DUE_TODAY');
    expect(getNoticeDeadline(notice({ responseDeadline: '2025-05-14' }), TODAY)).toMatchObject({ state: 'DUE_SOON', daysRemaining: 5 });
    expect(getNoticeDeadline(notice({ responseDeadline: '2025-05-24' }), TODAY)).toMatchObject({ state: 'UPCOMING', daysRemaining: 15 });
  });

  it('flags a missing deadline instead of hiding it', () => {
    const d = getNoticeDeadline(notice({ responseDeadline: undefined }), TODAY);
    expect(d.state).toBe('NONE');
    expect(d.detail).toBeTruthy();
  });

  it('shows responded notices as met, on time or late, and closed as closed', () => {
    expect(getNoticeDeadline(notice({ status: 'RESPONDED', responseDeadline: '2025-04-20', responseRecordedAt: '2025-04-18' }), TODAY).headline).toBe('Responded on time');
    expect(getNoticeDeadline(notice({ status: 'RESPONDED', responseDeadline: '2025-04-20', responseRecordedAt: '2025-04-25' }), TODAY).headline).toBe('Responded after the deadline');
    expect(getNoticeDeadline(notice({ status: 'CLOSED' }), TODAY).state).toBe('CLOSED');
  });

  it('sorts overdue first, then soonest, with finished notices last', () => {
    const order = sortByUrgency(SAMPLE_NOTICES, TODAY).map(n => n.id);
    expect(order[0]).toBe('ntc_it_143_1_intimation');
    expect(order[1]).toBe('ntc_gst_asmt10_mar25');
    expect(order.slice(-2)).toEqual(expect.arrayContaining(['ntc_epfo_ecr_query', 'ntc_mca_aoc4_latefee']));
  });

  it('summarizes open, action-required and overdue counts', () => {
    expect(summarizeNotices(SAMPLE_NOTICES, TODAY)).toEqual({ total: 5, open: 3, actionRequired: 1, overdue: 1, dueWithin7Days: 0 });
  });

  it('demo data covers every status', () => {
    expect(new Set(SAMPLE_NOTICES.map(n => n.status))).toEqual(new Set(['NEW', 'UNDER_REVIEW', 'ACTION_REQUIRED', 'RESPONDED', 'CLOSED']));
  });
});

describe('notice status changes', () => {
  it('only allows defined moves', () => {
    expect(allowedTransitions('CLOSED')).toEqual(['UNDER_REVIEW']);
    expect(validateTransition('NEW', 'RESPONDED', { note: 'x', responseDate: '2025-05-01', responseReference: 'r' })).toMatch(/cannot move/);
  });

  it('requires response details and a note to record a response', () => {
    expect(transitionRequirements('UNDER_REVIEW', 'RESPONDED').needsResponseDetails).toBe(true);
    expect(validateTransition('UNDER_REVIEW', 'RESPONDED', { note: 'sent' })).toMatch(/date/);
    expect(validateTransition('UNDER_REVIEW', 'RESPONDED', { note: 'sent', responseDate: '2025-05-01' })).toMatch(/reference/);
    expect(validateTransition('UNDER_REVIEW', 'RESPONDED', { note: 'sent', responseDate: '2025-05-01', responseReference: 'ACK1' })).toBeNull();
  });

  it('requires a reason to close or reopen', () => {
    expect(validateTransition('ACTION_REQUIRED', 'CLOSED', {})).toMatch(/note/i);
    expect(validateTransition('CLOSED', 'UNDER_REVIEW', { note: ' ' })).toMatch(/note/i);
    expect(validateTransition('CLOSED', 'UNDER_REVIEW', { note: 'Authority asked again' })).toBeNull();
  });

  it('lets simple review moves through without a note', () => {
    expect(validateTransition('NEW', 'UNDER_REVIEW', {})).toBeNull();
  });
});

describe('notice input validation', () => {
  const ok = { referenceNumber: 'R1', authority: 'GST' as const, category: 'SCRUTINY' as const, title: 'T', noticeDate: '2025-04-24', summary: 's' };

  it('accepts a complete notice', () => {
    expect(validateNoticeInput(ok)).toEqual({});
  });

  it('rejects missing fields and impossible dates', () => {
    const errs = validateNoticeInput({ ...ok, referenceNumber: ' ', title: '', summary: '', responseDeadline: '2025-04-01', amountInvolved: -5 });
    expect(Object.keys(errs).sort()).toEqual(['amountInvolved', 'referenceNumber', 'responseDeadline', 'summary', 'title']);
  });
});

describe('notice explanation', () => {
  const asmt = SAMPLE_NOTICES[0];
  const related = SAMPLE_COMPLIANCES.find(c => c.id === asmt.relatedComplianceId);

  it('always carries the not-advice disclaimer and the AI-generated framing', () => {
    const x = explainNotice(asmt, { relatedCompliance: related });
    expect(x.disclaimer).toBe(NOTICE_EXPLANATION_DISCLAIMER);
    expect(x.disclaimer).toMatch(/not legal, tax or professional advice/i);
  });

  it('draws on the knowledge base when a rule matches, and says so when none does', () => {
    expect(explainNotice(asmt, { relatedCompliance: related }).generatedFrom).toBe('KNOWLEDGE_BASE');
    const none = explainNotice(notice({ title: 'Something unusual', summary: 'A letter', category: 'OTHER', relatedComplianceId: undefined, periodLabel: undefined }), { knowledgeBase: [] });
    expect(none.generatedFrom).toBe('GENERAL_GUIDANCE_ONLY');
    expect(none.sources).toEqual([]);
  });

  it('does not imply every notice needs a professional', () => {
    const routine = explainNotice(notice({ category: 'INFORMATION_REQUEST', amountInvolved: undefined, responseDeadline: '2025-06-30', status: 'NEW' }), { knowledgeBase: [] });
    expect(routine.professional.level).toBe('OPTIONAL');
    expect(explainNotice(notice({ category: 'SHOW_CAUSE' }), { knowledgeBase: [] }).professional.level).toBe('STRONGLY_RECOMMENDED');
  });

  it('raises the level when the records disagree or the amount is large', () => {
    const base = notice({ category: 'INTIMATION', amountInvolved: 500, responseDeadline: '2025-06-30', status: 'NEW' });
    expect(explainNotice(base, { knowledgeBase: [] }).professional.level).toBe('OPTIONAL');
    expect(explainNotice(base, { knowledgeBase: [], openDiscrepancyCount: 2 }).professional.level).toBe('RECOMMENDED');
    expect(explainNotice({ ...base, amountInvolved: 250000 }, { knowledgeBase: [] }).professional.level).toBe('RECOMMENDED');
  });
});
