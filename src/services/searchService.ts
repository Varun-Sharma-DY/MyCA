import { ComplianceItem, DocumentRecord, BusinessRecordItem, Business, SearchResultItem } from '../types';

export interface SearchScope {
  compliances: ComplianceItem[];
  documents: DocumentRecord[];
  records: BusinessRecordItem[];
  business: Business | null;
}

const includes = (value: string | undefined | null, q: string) => !!value && value.toLowerCase().includes(q);

/**
 * Global search across compliance obligations, procedures, records,
 * documents, and business profile facts. Pure function over already-loaded
 * data — the caller (GlobalSearchModal) is responsible for fetching each
 * collection via its own service, exactly as every other page does.
 */
export const searchService = {
  search(query: string, scope: SearchScope): SearchResultItem[] {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];

    const results: SearchResultItem[] = [];

    for (const item of scope.compliances) {
      const matched = [item.name, item.code, item.category, item.reasonApplicable, item.statutoryAuthority]
        .find(v => includes(v, q));
      if (matched) {
        results.push({
          id: `compliance_${item.id}`,
          type: 'COMPLIANCE',
          title: item.name,
          subtitle: `${item.code} • ${item.category.replace('_', ' ')} • ${item.status.replace('_', ' ')}`,
          description: item.reasonApplicable,
          matchedOn: matched,
          navigateTab: 'compliance',
          complianceId: item.id
        });
      }
    }

    for (const doc of scope.documents) {
      const matched = [doc.name, doc.category, doc.type, ...(doc.tags || [])].find(v => includes(v, q));
      if (matched) {
        results.push({
          id: `document_${doc.id}`,
          type: 'DOCUMENT',
          title: doc.name,
          subtitle: `${doc.category.replace(/_/g, ' ')} • ${doc.status.replace(/_/g, ' ')}`,
          description: doc.associatedComplianceName ? `Linked to ${doc.associatedComplianceName}` : undefined,
          matchedOn: matched,
          navigateTab: 'documents'
        });
      }
    }

    for (const rec of scope.records) {
      const matched = [rec.name, rec.category, rec.subcategory, rec.accountSource, ...(rec.tags || [])].find(v => includes(v, q));
      if (matched) {
        results.push({
          id: `record_${rec.id}`,
          type: 'RECORD',
          title: rec.name,
          subtitle: `${rec.category.replace(/_/g, ' ')} • ${rec.period.label}`,
          description: rec.accountSource,
          matchedOn: matched,
          navigateTab: 'documents'
        });
      }
    }

    if (scope.business) {
      const b = scope.business;
      const facts: { label: string; value?: string }[] = [
        { label: 'Legal Name', value: b.legalName },
        { label: 'Trade Name', value: b.tradeName },
        { label: 'Entity Type', value: b.entityType.replace(/_/g, ' ') },
        { label: 'PAN', value: b.registrations.pan },
        { label: 'GSTIN', value: b.registrations.gstin },
        { label: 'TAN', value: b.registrations.tan },
        { label: 'CIN', value: b.registrations.cin },
        { label: 'Industry', value: b.operations.industry },
        { label: 'Registered Address', value: b.operations.registeredAddress },
        { label: 'State', value: b.operations.state }
      ];
      for (const fact of facts) {
        if (includes(fact.value, q)) {
          results.push({
            id: `business_${fact.label}`,
            type: 'BUSINESS_INFO',
            title: fact.label,
            subtitle: fact.value,
            navigateTab: 'business'
          });
        }
      }
    }

    return results.slice(0, 40);
  }
};
