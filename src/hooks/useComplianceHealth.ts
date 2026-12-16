import { useEffect, useState } from 'react';
import type { Business, ComplianceItem } from '../types';
import { getRulesEngine } from '../services/rulesEngine';
import type { ComplianceHealthFacts } from '../services/complianceEngine';

/** Health facts for the active business, computed through the rules-engine port (local today, backend-ready). */
export function useComplianceHealth(business: Business | null, compliances: ComplianceItem[]): ComplianceHealthFacts | null {
  const [facts, setFacts] = useState<ComplianceHealthFacts | null>(null);

  useEffect(() => {
    if (!business) { setFacts(null); return; }
    let live = true;
    const engine = getRulesEngine();
    engine.getDataGaps(business)
      .then(gaps => engine.getHealthFacts(compliances, gaps))
      .then(f => { if (live) setFacts(f); })
      .catch(() => { if (live) setFacts(null); });
    return () => { live = false; };
  }, [business, compliances]);

  return facts;
}
