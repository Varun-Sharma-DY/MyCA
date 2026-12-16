import type { GovernmentNotice } from '../types';
import type { NoticeRepository } from './contracts';
import { SAMPLE_NOTICES } from '../api/mockData/sampleNotices';
import { readJson, writeJson } from './storage';

const KEY = 'myca_government_notices';

function all(): GovernmentNotice[] {
  const stored = readJson<GovernmentNotice[] | null>(KEY, null);
  if (stored) return stored;
  writeJson(KEY, SAMPLE_NOTICES);
  return SAMPLE_NOTICES;
}

export const noticesRepository: NoticeRepository = {
  async listByBusiness(businessId) {
    return all().filter(n => n.businessId === businessId);
  },
  async getById(id) {
    return all().find(n => n.id === id);
  },
  async save(notice) {
    const list = all();
    const i = list.findIndex(n => n.id === notice.id);
    if (i >= 0) list[i] = notice;
    else list.unshift(notice);
    writeJson(KEY, list);
  }
};
