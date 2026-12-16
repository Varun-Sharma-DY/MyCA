import type { Business, ComplianceItem, DataGap } from '../types';
import { getComplianceHealthFacts, getDataGaps, type ComplianceHealthFacts } from './complianceEngine';

/**
 * The seam between the UI and whoever decides compliance facts. Today the rules are computed in the
 * browser (complianceEngine.ts). A backend rules engine can implement this interface and be installed
 * with setRulesEngine() without touching any component: hooks call the engine through this port and
 * already treat the result as async.
 */
export interface ComplianceRulesEngine {
  getDataGaps(business: Business): Promise<DataGap[]>;
  getHealthFacts(compliances: ComplianceItem[], gaps: DataGap[]): Promise<ComplianceHealthFacts>;
}

export const localRulesEngine: ComplianceRulesEngine = {
  async getDataGaps(business) {
    return getDataGaps(business);
  },
  async getHealthFacts(compliances, gaps) {
    return getComplianceHealthFacts(compliances, gaps);
  }
};

let engine: ComplianceRulesEngine = localRulesEngine;

export function setRulesEngine(next: ComplianceRulesEngine): void {
  engine = next;
}

export function getRulesEngine(): ComplianceRulesEngine {
  return engine;
}
