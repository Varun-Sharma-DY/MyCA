import type { BusinessMembership } from '../types';
import type { MemberRepository } from './contracts';
import { SAMPLE_MEMBERS } from '../api/mockData/sampleMembers';
import { readJson, writeJson } from './storage';

const KEY = 'myca_business_members';

function all(): BusinessMembership[] {
  const stored = readJson<BusinessMembership[] | null>(KEY, null);
  if (stored) return stored;
  writeJson(KEY, SAMPLE_MEMBERS);
  return SAMPLE_MEMBERS;
}

export const membersRepository: MemberRepository = {
  async listByBusiness(businessId) {
    return all().filter(m => m.businessId === businessId);
  },
  async save(member) {
    const list = all();
    const i = list.findIndex(m => m.id === member.id);
    if (i >= 0) list[i] = member;
    else list.push(member);
    writeJson(KEY, list);
  }
};

export const MEMBERS_STORAGE_KEY = KEY;
