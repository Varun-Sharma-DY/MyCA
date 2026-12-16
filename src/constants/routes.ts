/**
 * Centralized route path definitions.
 * All in-app navigation (Sidebar, TopHeader, MobileBottomNav, redirects, guards)
 * should reference these constants rather than hardcoding path strings.
 *
 * Detail routes expose an id-builder (e.g. `complianceDetail('abc')`) for future
 * deep-linking. The corresponding route is registered twice in AppRoutes — once
 * bare, once with the :id param — so navigating to either form always resolves;
 * the page itself is not required to read the param today.
 */
export const ROUTES = {
  login: '/login',
  terms: '/terms',
  privacy: '/privacy',
  onboarding: '/onboarding',

  home: '/',
  compliance: '/compliance',
  complianceDetail: (complianceId: string) => `/compliance/${complianceId}`,
  calendar: '/calendar',
  documents: '/documents',
  documentDetail: (recordId: string) => `/documents/${recordId}`,
  integrations: '/integrations',
  business: '/business',
  businessDetail: (businessId: string) => `/business/${businessId}`,
  more: '/more',
  guide: '/guide',
  notices: '/notices',
  noticeDetail: (noticeId: string) => `/notices/${noticeId}`,
  settings: '/settings',
  settingsSection: (sectionId: string) => `/settings/${sectionId}`
} as const;

/** Route param names used by the detail routes above. */
export const ROUTE_PARAMS = {
  complianceId: 'complianceId',
  recordId: 'recordId',
  businessId: 'businessId'
} as const;
