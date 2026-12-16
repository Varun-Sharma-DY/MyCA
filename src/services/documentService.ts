import { documentsRepository } from '../repositories/documentsRepository';
import { DocumentRecord, DocumentType } from '../types';

export const documentService = {
  async getDocuments(businessId: string): Promise<DocumentRecord[]> {
    const res = await documentsRepository.getDocuments(businessId);
    return res.data;
  },

  async uploadDocument(businessId: string, metadata: {
    name: string;
    type: DocumentType;
    category: DocumentRecord['category'];
    associatedComplianceId?: string;
    associatedComplianceName?: string;
    tags: string[];
    fileSizeFormatted: string;
  }): Promise<DocumentRecord> {
    const res = await documentsRepository.uploadDocument(businessId, metadata);
    return res.data;
  },

  filterDocuments(
    documents: DocumentRecord[],
    selectedType: string,
    searchQuery: string = ''
  ): DocumentRecord[] {
    return documents.filter(doc => {
      if (selectedType !== 'ALL' && doc.type !== selectedType) {
        return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesName = doc.name.toLowerCase().includes(q);
        const matchesCat = doc.category.toLowerCase().includes(q);
        const matchesTags = doc.tags.some(t => t.toLowerCase().includes(q));
        return matchesName || matchesCat || matchesTags;
      }
      return true;
    });
  }
};
