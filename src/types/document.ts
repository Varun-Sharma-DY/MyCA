/**
 * Document entity representation
 * Prepares the UI for cloud object storage without storing raw binaries in state.
 */

export type DocumentType = 
  | 'INVOICE'
  | 'TAX_RETURN'
  | 'CHALLAN'
  | 'REGISTRATION_CERTIFICATE'
  | 'FINANCIAL_STATEMENT'
  | 'GOVERNMENT_NOTICE'
  | 'BOARD_RESOLUTION'
  | 'SUPPORTING_DOCUMENT';

export type DocumentVerificationStatus = 'VERIFIED' | 'PENDING_VERIFICATION' | 'REJECTED';

export interface DocumentRecord {
  id: string;
  businessId: string;
  name: string;
  type: DocumentType;
  category: 'GST' | 'INCOME_TAX' | 'MCA' | 'PAYROLL' | 'CORPORATE';
  fileSizeFormatted: string;
  mimeType: string;
  uploadDate: string;
  associatedComplianceId?: string;
  associatedComplianceName?: string;
  status: DocumentVerificationStatus;
  storageRefKey: string; // Cloud storage key pointer (S3 / GCS bucket path)
  downloadUrl?: string;
  tags: string[];
  uploadedByUserName: string;
}
