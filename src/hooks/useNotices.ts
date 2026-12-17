import { useCallback, useEffect, useMemo, useState } from 'react';
import type { GovernmentNotice, NoticeAttachmentKind, NoticeStatus } from '../types';
import { useBusiness } from '../context/BusinessContext';
import { useAsync } from './useAsync';
import { resourceCache, cacheKeys } from './resourceCache';
import { noticeService } from '../services/noticeService';
import { NoticeInput, summarizeNotices } from '../services/noticeLogic';
import { reconciliationService } from '../services/reconciliationService';
import { isOpenDiscrepancy } from '../types';

export interface NoticeDocumentInput {
  kind: NoticeAttachmentKind;
  name: string;
  sizeLabel?: string;
  format?: string;
  recordId?: string;
  supersedesId?: string;
  note?: string;
}

/** Notices for the active business, plus every mutation, kept in sync locally after each service call. */
export function useNotices() {
  const { activeBusiness, compliances } = useBusiness();
  const businessId = activeBusiness?.id;

  const cacheKey = businessId ? cacheKeys.notices(businessId) : undefined;
  const { data, error, isLoading, retry } = useAsync(
    async () => (businessId ? noticeService.list(businessId) : []),
    [businessId],
    cacheKey
  );
  const [notices, setNotices] = useState<GovernmentNotice[]>(() => (cacheKey ? resourceCache.get<GovernmentNotice[]>(cacheKey) : undefined) ?? []);
  useEffect(() => { if (data) setNotices(data); }, [data]);
  // Changes made here (new notice, status change) are what the next visit should show first.
  useEffect(() => { if (cacheKey && data) resourceCache.set(cacheKey, notices); }, [cacheKey, data, notices]);

  const replace = useCallback((n: GovernmentNotice) => {
    setNotices(prev => prev.map(x => (x.id === n.id ? n : x)));
    return n;
  }, []);

  const summary = useMemo(() => summarizeNotices(notices), [notices]);

  const create = useCallback(async (input: NoticeInput, firstDocument?: Parameters<typeof noticeService.create>[2]) => {
    if (!businessId) throw new Error('Select a business first.');
    const created = await noticeService.create(businessId, input, firstDocument);
    setNotices(prev => [created, ...prev]);
    return created;
  }, [businessId]);

  const openDiscrepancyCount = useCallback(async (complianceId?: string): Promise<number> => {
    if (!businessId || !complianceId) return 0;
    try {
      const list = await reconciliationService.getDiscrepancies(businessId);
      return list.filter(d => d.relatedComplianceIds.includes(complianceId) && d.status !== 'MATCHED' && isOpenDiscrepancy(d)).length;
    } catch {
      return 0;
    }
  }, [businessId]);

  return {
    notices,
    compliances,
    business: activeBusiness,
    summary,
    isLoading,
    error,
    retry,
    create,
    openDiscrepancyCount,
    updateDetails: async (id: string, patch: Partial<NoticeInput>) => replace(await noticeService.updateDetails(id, patch)),
    changeStatus: async (id: string, to: NoticeStatus, input: { note?: string; responseDate?: string; responseReference?: string }) =>
      replace(await noticeService.changeStatus(id, to, input)),
    addDocument: async (id: string, doc: NoticeDocumentInput) => replace(await noticeService.addAttachment(id, doc)),
    addEntry: async (id: string, type: 'NOTE' | 'ACTION_TAKEN', text: string) => replace(await noticeService.addTimelineEntry(id, type, text)),
    recordHandoff: async (id: string, kind: 'PREPARED' | 'SHARED', note?: string) => replace(await noticeService.recordHandoff(id, kind, note))
  };
}

export type UseNoticesResult = ReturnType<typeof useNotices>;
