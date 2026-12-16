/**
 * Canonical REST API Endpoints
 * Frontend communicates exclusively through these endpoints or their service wrappers.
 */

export const API_ENDPOINTS = {
  // Authentication
  AUTH_LOGIN: '/api/v1/auth/login',
  AUTH_REGISTER: '/api/v1/auth/register',
  AUTH_FORGOT_PASSWORD: '/api/v1/auth/forgot-password',
  AUTH_VERIFY_EMAIL: '/api/v1/auth/verify-email',
  AUTH_ME: '/api/v1/auth/me',
  AUTH_LOGOUT: '/api/v1/auth/logout',

  // Business
  BUSINESSES: '/api/v1/businesses',
  BUSINESS_BY_ID: (id: string) => `/api/v1/businesses/${id}`,
  BUSINESS_PROFILE: (id: string) => `/api/v1/businesses/${id}/profile`,
  BUSINESS_MEMBERS: (id: string) => `/api/v1/businesses/${id}/members`,

  // Compliance
  COMPLIANCES: (businessId: string) => `/api/v1/businesses/${businessId}/compliances`,
  COMPLIANCE_DETAIL: (businessId: string, id: string) => `/api/v1/businesses/${businessId}/compliances/${id}`,
  COMPLIANCE_SUBMIT: (businessId: string, id: string) => `/api/v1/businesses/${businessId}/compliances/${id}/submit`,
  COMPLIANCE_RULES: '/api/v1/rules',

  // Calendar
  CALENDAR_DEADLINES: (businessId: string) => `/api/v1/businesses/${businessId}/calendar`,

  // Documents
  DOCUMENTS: (businessId: string) => `/api/v1/businesses/${businessId}/documents`,
  DOCUMENT_UPLOAD: (businessId: string) => `/api/v1/businesses/${businessId}/documents/upload`,
  DOCUMENT_DETAIL: (businessId: string, id: string) => `/api/v1/businesses/${businessId}/documents/${id}`,

  // Transactions / Activity
  RECENT_ACTIVITY: (businessId: string) => `/api/v1/businesses/${businessId}/activity`,
  TRANSACTIONS: (businessId: string) => `/api/v1/businesses/${businessId}/transactions`,

  // Notifications
  NOTIFICATIONS: '/api/v1/notifications',
  NOTIFICATION_MARK_READ: (id: string) => `/api/v1/notifications/${id}/read`,

  // AI Assistant (Grounded MyCA)
  AI_QUERY: '/api/v1/ai/query',
  AI_KNOWLEDGE_TOPICS: '/api/v1/ai/topics',

  // Integrations
  INTEGRATIONS: (businessId: string) => `/api/v1/businesses/${businessId}/integrations`,
} as const;
