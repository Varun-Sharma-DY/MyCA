import { describe, it, expect } from 'vitest';
import { tabToPath, getNavTabFromPathname } from './navTab';
import type { NavTab } from '../components/layout/Sidebar';

const ALL_TABS: NavTab[] = ['home', 'compliance', 'calendar', 'documents', 'integrations', 'business', 'notices', 'settings', 'more'];

describe('navTab routing map', () => {
  it('round-trips every tab through its path', () => {
    for (const tab of ALL_TABS) {
      expect(getNavTabFromPathname(tabToPath(tab))).toBe(tab);
    }
  });

  it('resolves future deep-link paths to their parent tab', () => {
    expect(getNavTabFromPathname('/compliance/gstr1-apr')).toBe('compliance');
    expect(getNavTabFromPathname('/documents/rec_bank_hdfc_apr26_v2')).toBe('documents');
    expect(getNavTabFromPathname('/business/biz_sharma_eng_01')).toBe('business');
  });

  it('falls back to home for the root and unknown paths', () => {
    expect(getNavTabFromPathname('/')).toBe('home');
    expect(getNavTabFromPathname('/does-not-exist')).toBe('home');
  });
});
