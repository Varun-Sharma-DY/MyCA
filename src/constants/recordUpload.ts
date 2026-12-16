/**
 * Static option lists for the Record Upload wizard.
 * Extracted verbatim from RecordUploadModal.tsx.
 */

export const BANK_NAME_OPTIONS: string[] = [
  'HDFC Bank',
  'ICICI Bank',
  'State Bank of India (SBI)',
  'Axis Bank',
  'Kotak Mahindra Bank',
  'Bank of Baroda',
  'Other Commercial Bank'
];

export const BANK_ACCOUNT_TYPE_OPTIONS: { value: string; label: string }[] = [
  { value: 'Current', label: 'Current Account' },
  { value: 'Cash Credit / Overdraft (CC/OD)', label: 'Cash Credit / Overdraft (CC/OD)' },
  { value: 'Savings', label: 'Savings Account (Personal / Sole Prop)' },
  { value: 'Corporate Credit Card', label: 'Corporate Credit Card' }
];

export const UPLOAD_STEP_LABELS: { num: 1 | 2 | 3 | 4 | 5; label: string }[] = [
  { num: 1, label: 'Record Type' },
  { num: 2, label: 'Period' },
  { num: 3, label: 'Account / Source' },
  { num: 4, label: 'Upload File' },
  { num: 5, label: 'Review & Confirm' }
];

export const VALID_UPLOAD_FILE_FORMATS = ['PDF', 'CSV', 'XLSX', 'XLS', 'XML', 'JSON', 'ZIP', 'PNG', 'JPG'] as const;
