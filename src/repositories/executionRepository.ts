/**
 * Execution-layer data-access boundary: workflow drafts and completions,
 * extraction confirmations, discrepancy resolutions, record links, and
 * professional-assistance requests. Backed by localStorage today; services
 * only ever call this, so a real backend can replace it later.
 */
export const EXECUTION_STORAGE_KEYS = {
  WORKFLOW_DRAFTS: 'myca_workflow_drafts',
  WORKFLOW_COMPLETIONS: 'myca_workflow_completions',
  FIELD_OVERRIDES: 'myca_extracted_field_overrides',
  UPLOADED_INTELLIGENCE: 'myca_uploaded_intelligence',
  DISCREPANCY_RESOLUTIONS: 'myca_discrepancy_resolutions',
  USER_RECORD_LINKS: 'myca_user_record_links',
  ESCALATION_REQUESTS: 'myca_escalation_requests'
} as const;

function getStorage<T>(key: string, fallback: T): T {
  try {
    const item = localStorage.getItem(key);
    return item ? (JSON.parse(item) as T) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // quota exceeded or storage unavailable
  }
}

export const executionRepository = {
  STORAGE_KEYS: EXECUTION_STORAGE_KEYS,
  getStorage,
  setStorage
};
