import type { NavTab } from '../components/layout/Sidebar';
import { ROUTES } from '../constants/routes';

/** Maps a NavTab (Sidebar/TopHeader/MobileBottomNav's existing prop type) to its route path. */
export function tabToPath(tab: NavTab): string {
  switch (tab) {
    case 'home': return ROUTES.home;
    case 'compliance': return ROUTES.compliance;
    case 'calendar': return ROUTES.calendar;
    case 'documents': return ROUTES.documents;
    case 'integrations': return ROUTES.integrations;
    case 'business': return ROUTES.business;
    case 'more': return ROUTES.more;
    case 'guide': return ROUTES.guide;
    case 'notices': return ROUTES.notices;
    case 'settings': return ROUTES.settings;
    default: return ROUTES.home;
  }
}

/**
 * Maps the current URL back to a NavTab. Prefix-matched so that future deep
 * links (e.g. /compliance/:complianceId) still resolve to the right tab.
 */
export function getNavTabFromPathname(pathname: string): NavTab {
  if (pathname.startsWith(ROUTES.compliance)) return 'compliance';
  if (pathname.startsWith(ROUTES.calendar)) return 'calendar';
  if (pathname.startsWith(ROUTES.documents)) return 'documents';
  if (pathname.startsWith(ROUTES.integrations)) return 'integrations';
  if (pathname.startsWith(ROUTES.business)) return 'business';
  if (pathname.startsWith(ROUTES.more)) return 'more';
  if (pathname.startsWith(ROUTES.guide)) return 'guide';
  if (pathname.startsWith(ROUTES.notices)) return 'notices';
  if (pathname.startsWith(ROUTES.settings)) return 'settings';
  return 'home';
}
