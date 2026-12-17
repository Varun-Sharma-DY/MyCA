import React, { useState, useEffect, useRef, useCallback, Suspense } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { useReducedMotion } from 'motion/react';
import { Sidebar, NavTab } from './Sidebar';
import { TopHeader } from './TopHeader';
import { MobileBottomNav } from './MobileBottomNav';
import { QuickActionModal } from './QuickActionModal';
import { MyCAAssistantDrawer } from '../ai/MyCAAssistantDrawer';
import { ComplianceWorkflowModal } from '../compliance/ComplianceWorkflowModal';
import { RecordUploadModal } from '../records/RecordUploadModal';
import { AddBusinessModal } from '../business/AddBusinessModal';
import { AddTransactionModal } from '../../pages/transactions/AddTransactionModal';
import { TermsPage } from '../../pages/legal/TermsPage';
import { LoadingState } from '../common/LoadingState';
import { ErrorBoundary } from '../common/ErrorBoundary';
import { GlobalSearchModal } from '../search/GlobalSearchModal';
import { ToastProvider, useToast } from '../ui/Toast';
import { ScrollAids } from '../ui/ScrollAids';
import { PageVisitContext } from '../ui/PageVisit';
import { lazyPage } from './lazyPage';
import { usePageTransition } from './usePageTransition';
import { PageSwap } from './PageSwap';
import { useScrollReveal } from '../ui/useScrollReveal';
import { prefetchPageData } from './pageData';

import { useBusiness } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import { usePermissions } from '../../context/PermissionContext';
import { PermissionDeniedState } from '../common/PermissionDeniedState';
import { RequirePermission } from '../common/RequirePermission';
import type { Permission } from '../../types';
import { ComplianceItem } from '../../types';
import { recentRepository } from '../../repositories/recentRepository';
import { getNavTabFromPathname, tabToPath } from '../../routes/navTab';
import { clearArrival, hasRecentArrival } from './arrival';

// Tab pages are code-split out of the initial bundle, then preloaded as soon
// as the shell mounts. A loaded page renders synchronously, so the incoming
// half of a page transition is always complete.
const pages = {
  home: lazyPage(() => import('../../pages/home/HomePage').then(m => m.HomePage)),
  compliance: lazyPage(() => import('../../pages/compliance/CompliancePage').then(m => m.CompliancePage)),
  calendar: lazyPage(() => import('../../pages/calendar/CalendarPage').then(m => m.CalendarPage)),
  documents: lazyPage(() => import('../../pages/documents/DocumentsPage').then(m => m.DocumentsPage)),
  business: lazyPage(() => import('../../pages/business/BusinessProfilePage').then(m => m.BusinessProfilePage)),
  more: lazyPage(() => import('../../pages/more/MorePage').then(m => m.MorePage)),
  guide: lazyPage(() => import('../../pages/guide/GuidePage').then(m => m.GuidePage)),
  notices: lazyPage(() => import('../../pages/notices/NoticesPage').then(m => m.NoticesPage)),
  settings: lazyPage(() => import('../../pages/settings/SettingsPage').then(m => m.SettingsPage)),
  integrations: lazyPage(() => import('../integrations/AccountingSoftwareView').then(m => m.AccountingSoftwareView))
};

const HomePage = pages.home.Page;
const CompliancePage = pages.compliance.Page;
const CalendarPage = pages.calendar.Page;
const DocumentsPage = pages.documents.Page;
const BusinessProfilePage = pages.business.Page;
const NoticesPage = pages.notices.Page;
const SettingsPage = pages.settings.Page;
const MorePage = pages.more.Page;
const GuidePage = pages.guide.Page;
const AccountingSoftwareView = pages.integrations.Page;

const TAB_ORDER: NavTab[] = ['home', 'compliance', 'notices', 'calendar', 'documents', 'integrations', 'business', 'settings', 'more', 'guide'];

const TAB_PERMISSION: Partial<Record<NavTab, Permission>> = {
  compliance: 'compliance.view',
  calendar: 'compliance.view',
  documents: 'records.view',
  integrations: 'integrations.view'
};

/**
 * Remembers each section's scroll position, so coming back returns you to
 * where you were and new sections start at the top. Kept for the session.
 */
function useSectionScrollMemory(scrollRef: React.RefObject<HTMLElement | null>) {
  const positions = useRef(new Map<string, number>());
  /** The section actually on screen; the shell keeps it up to date. */
  const current = useRef('');

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        positions.current.set(current.current, el.scrollTop);
      });
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => { cancelAnimationFrame(frame); el.removeEventListener('scroll', onScroll); };
  }, [scrollRef]);

  const save = useCallback((key: string) => {
    if (scrollRef.current) positions.current.set(key, scrollRef.current.scrollTop);
  }, [scrollRef]);

  /** Call once the incoming section is in the DOM. Retries if its content is still loading. */
  const restore = useCallback((key: string) => {
    const el = scrollRef.current;
    if (!el) return;
    const target = positions.current.get(key) ?? 0;
    el.scrollTop = target;
    let tries = 0;
    const retry = () => {
      const node = scrollRef.current;
      if (!node || tries++ > 8 || current.current !== key) return;
      if (Math.abs(node.scrollTop - target) > 2) {
        node.scrollTop = target;
        window.setTimeout(retry, 60);
      }
    };
    if (target > 0) window.setTimeout(retry, 60);
  }, [scrollRef]);

  return { current, save, restore };
}

const ShellContent: React.FC = () => {
  const { compliances, recordFiling, activeBusiness } = useBusiness();
  const { logout, user } = useAuth();
  const { access, isResolving, can } = usePermissions();
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = !!useReducedMotion();
  const { notify } = useToast();
  const mainRef = useRef<HTMLElement>(null);

  // Navigation state — derived from the URL rather than local state, so
  // browser back/forward, refresh, and direct links all work naturally.
  // `currentTab` follows the address at once (it drives the navigation
  // highlight); the page area follows `shown`, which switches with a fade.
  const currentTab: NavTab = getNavTabFromPathname(location.pathname);
  const [showTerms, setShowTerms] = useState<boolean>(false);

  const scrollMemory = useSectionScrollMemory(mainRef);
  // Arriving from sign-in or onboarding: the dark backdrop dissolves while
  // the rail, header and page settle in, once.
  const [arriving, setArriving] = useState(hasRecentArrival);
  useEffect(() => {
    if (!arriving) return;
    clearArrival();
    const t = window.setTimeout(() => setArriving(false), 1200);
    return () => window.clearTimeout(t);
  }, [arriving]);
  useScrollReveal(mainRef);
  const businessId = activeBusiness?.id;
  const { shown, pending } = usePageTransition({
    location,
    keyOf: getNavTabFromPathname,
    prepare: pathname => {
      const tab = getNavTabFromPathname(pathname);
      return Promise.all([
        tab in pages ? pages[tab as keyof typeof pages].preload() : Promise.resolve(),
        businessId ? prefetchPageData(tab, businessId, can) : Promise.resolve()
      ]);
    },
    beforeSwap: scrollMemory.save,
    afterSwap: key => scrollMemory.restore(key)
  });
  const shownTab: NavTab = getNavTabFromPathname(shown.pathname);
  scrollMemory.current.current = shownTab;
  const pageKey = showTerms ? 'terms' : shownTab;

  // Entrance effects play the first time a section is seen; after that the
  // page simply fades in with everything in place.
  const visited = useRef(new Set<string>());
  const visit = useRef<{ key: string; revisit: boolean } | null>(null);
  if (visit.current?.key !== pageKey) {
    visit.current = { key: pageKey, revisit: visited.current.has(pageKey) };
    visited.current.add(pageKey);
  }
  const revisit = visit.current.revisit;

  // Slide the way the navigation reads: further down the menu comes in from the
  // right, going back up comes in from the left.
  const direction = useRef<{ tab: NavTab; dir: 1 | -1 }>({ tab: currentTab, dir: 1 });
  if (direction.current.tab !== currentTab) {
    direction.current = { tab: currentTab, dir: TAB_ORDER.indexOf(currentTab) >= TAB_ORDER.indexOf(direction.current.tab) ? 1 : -1 };
  }

  // Switching business swaps every name and figure on the page: the whole
  // page cross-fades (no sideways movement) so the change of context reads.
  const swapKey = `${businessId ?? 'none'}:${pageKey}`;
  const lastSwap = useRef({ business: businessId, page: pageKey, dir: 1 as number });
  if (lastSwap.current.business !== businessId || lastSwap.current.page !== pageKey) {
    const businessOnly = lastSwap.current.page === pageKey;
    lastSwap.current = { business: businessId, page: pageKey, dir: businessOnly ? 0 : direction.current.dir };
  }
  const pageDir = lastSwap.current.dir;

  const handleSelectTab = (tab: NavTab) => {
    setShowTerms(false);
    if (tab === currentTab && mainRef.current) {
      // Re-selecting the current section returns to its top.
      mainRef.current.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
      if (location.pathname !== tabToPath(tab)) navigate(tabToPath(tab));
      return;
    }
    navigate(tabToPath(tab));
  };

  useEffect(() => {
    Object.values(pages).forEach(page => {
      page.preload().catch(() => {
        // A failed preload is harmless: the page retries on first visit and
        // the ErrorBoundary below handles a genuine failure.
      });
    });
  }, []);

  // Warm the data cache for every section this role can open.
  useEffect(() => {
    if (!businessId || isResolving) return;
    (Object.keys(pages) as NavTab[]).forEach(tab => void prefetchPageData(tab, businessId, can));
  }, [businessId, isResolving]); // eslint-disable-line react-hooks/exhaustive-deps

  // Dialog & Drawer state
  const [isMyCAOpen, setIsMyCAOpen] = useState(false);
  const [isQuickActionOpen, setIsQuickActionOpen] = useState(false);
  const [isUploadDocOpen, setIsUploadDocOpen] = useState(false);
  const [isAddTxnOpen, setIsAddTxnOpen] = useState(false);
  const [isAddBusinessOpen, setIsAddBusinessOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchMorph, setSearchMorph] = useState(true);
  const [activeWorkflowItem, setActiveWorkflowItem] = useState<ComplianceItem | null>(null);

  // Global search shortcut: Ctrl/⌘+K anywhere, or "/" when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = !!target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setSearchMorph(false);
        setIsSearchOpen(open => !open);
      } else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        setSearchMorph(false);
        setIsSearchOpen(true);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /** Opens an obligation's guided workflow and remembers it as recently opened. */
  const openWorkflow = useCallback((item: ComplianceItem) => {
    setActiveWorkflowItem(item);
    recentRepository.recordItem(user?.id, activeBusiness?.id, {
      id: `compliance_${item.id}`,
      type: 'COMPLIANCE',
      title: item.name,
      subtitle: `${item.code} • ${item.category.replace('_', ' ')}`,
      navigateTab: 'compliance',
      complianceId: item.id
    });
  }, [user?.id, activeBusiness?.id]);

  const handleOpenWorkflowById = (complianceId: string) => {
    const item = compliances.find(c => c.id === complianceId);
    if (item) {
      openWorkflow(item);
    }
  };

  if (!isResolving && !access.role) {
    return (
      <div className="app-canvas flex min-h-screen items-center justify-center p-4">
        <PermissionDeniedState
          title="You can't open this business right now"
          message={access.reason ?? 'You do not have access to this business.'}
          actionLabel="Sign out"
          onAction={logout}
        />
      </div>
    );
  }

  const tabLocked = !!TAB_PERMISSION[shownTab] && !can(TAB_PERMISSION[shownTab]!);

  return (
    <div className={`app-canvas flex h-dvh overflow-hidden font-sans text-slate-800 ${arriving ? 'shell-arrive' : ''}`}>
      {arriving && <div aria-hidden="true" className="arrival-veil login-canvas" />}
      <a
        href="#main-content"
        onClick={e => { e.preventDefault(); mainRef.current?.focus(); }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-xl focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-indigo-800 focus:shadow-lg"
      >
        Skip to main content
      </a>

      {/* Desktop Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        onOpenMyCA={() => setIsMyCAOpen(true)}
        onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <TopHeader
          onOpenMyCA={() => setIsMyCAOpen(true)}
          onOpenQuickAction={() => setIsQuickActionOpen(true)}
          onOpenSearch={viaKeyboard => { setSearchMorph(!viaKeyboard); setIsSearchOpen(true); }}
          onNavigateToTab={handleSelectTab}
          currentTab={currentTab}
          isSearchOpen={isSearchOpen}
        />

        <ScrollAids scrollRef={mainRef} resetKey={pageKey} />

        {/* Page scroll area */}
        <main
          ref={mainRef}
          id="main-content"
          data-spatial-group="main"
          tabIndex={-1}
          className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-28 pt-5 outline-none sm:px-6 sm:pt-7 md:px-8 md:pb-12"
        >
          <PageSwap swapKey={swapKey} direction={pageDir} viewport={mainRef}>
          <div
            key={swapKey}
            className={`mx-auto max-w-7xl page-enter ${revisit ? 'is-revisit' : ''} ${pending ? 'page-pending' : ''}`}
            style={{ ['--page-dir' as string]: pageDir }}
          >
            <PageVisitContext.Provider value={{ revisit }}>
              {/* The page area renders for the address it is showing, so the outgoing
                  page never reacts to the next address mid-transition. */}
              <Routes location={shown}>
                <Route path="*" element={
                  <>
                  {showTerms ? (
                    <TermsPage embedded onBack={() => setShowTerms(false)} />
                  ) : tabLocked ? (
                    <RequirePermission permission={TAB_PERMISSION[shownTab]!}><span /></RequirePermission>
                  ) : (
                    <ErrorBoundary resetKey={shownTab}>
                      <Suspense fallback={<LoadingState message="Loading this section…" subMessage="" />}>
                        {shownTab === 'home' && (
                          <HomePage
                            onNavigateToTab={tab => navigate(tabToPath(tab))}
                            onOpenWorkflow={openWorkflow}
                            onOpenMyCA={() => setIsMyCAOpen(true)}
                            onOpenQuickAction={() => setIsQuickActionOpen(true)}
                            onOpenUpload={() => setIsUploadDocOpen(true)}
                          />
                        )}

                        {shownTab === 'notices' && (
                          <NoticesPage onOpenComplianceWorkflow={handleOpenWorkflowById} />
                        )}

                        {shownTab === 'settings' && <SettingsPage />}

                        {shownTab === 'compliance' && (
                          <CompliancePage
                            onOpenWorkflow={openWorkflow}
                            onOpenQuickAction={() => setIsQuickActionOpen(true)}
                            onNavigateToTab={tab => navigate(tabToPath(tab))}
                          />
                        )}

                        {shownTab === 'calendar' && (
                          <CalendarPage onOpenWorkflowById={handleOpenWorkflowById} />
                        )}

                        {shownTab === 'documents' && (
                          <DocumentsPage
                            onOpenUpload={() => setIsUploadDocOpen(true)}
                            onNavigateToBusinessProfile={() => navigate(tabToPath('business'))}
                            onNavigateToIntegrations={() => navigate(tabToPath('integrations'))}
                            onOpenComplianceWorkflow={handleOpenWorkflowById}
                          />
                        )}

                        {shownTab === 'integrations' && (
                          <AccountingSoftwareView
                            onNavigateToBusinessProfile={() => navigate(tabToPath('business'))}
                            onNavigateToRecordsRepository={() => navigate(tabToPath('documents'))}
                          />
                        )}

                        {shownTab === 'business' && <BusinessProfilePage />}

                        {shownTab === 'guide' && <GuidePage />}

                        {shownTab === 'more' && (
                          <MorePage
                            onNavigateToTab={tab => navigate(tabToPath(tab))}
                            onOpenTerms={() => setShowTerms(true)}
                            onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
                            onOpenMyCA={() => setIsMyCAOpen(true)}
                            onNavigateToIntegrations={() => navigate(tabToPath('integrations'))}
                          />
                        )}
                      </Suspense>
                    </ErrorBoundary>
                  )}
                  </>
                } />
              </Routes>
            </PageVisitContext.Provider>
          </div>
          </PageSwap>
        </main>

        {/* Mobile Bottom Navigation */}
        <MobileBottomNav currentTab={currentTab} onSelectTab={handleSelectTab} />
      </div>

      {/* Guided Compliance Workflow */}
      <ComplianceWorkflowModal
        item={activeWorkflowItem}
        isOpen={Boolean(activeWorkflowItem)}
        onClose={() => setActiveWorkflowItem(null)}
        onSubmitFiling={async payload => {
          // The workflow stays open afterwards so the user can see the stored completion record.
          await recordFiling(payload);
        }}
        onNavigateToTab={tab => navigate(tabToPath(tab))}
        onOpenUpload={() => setIsUploadDocOpen(true)}
      />

      {/* Grounded MyCA AI Advisor Drawer */}
      <MyCAAssistantDrawer
        isOpen={isMyCAOpen}
        onClose={() => setIsMyCAOpen(false)}
        onNavigateToTab={tab => {
          setIsMyCAOpen(false);
          navigate(tabToPath(tab));
        }}
      />

      {/* Quick Action Dialog */}
      <QuickActionModal
        isOpen={isQuickActionOpen}
        onClose={() => setIsQuickActionOpen(false)}
        onNavigateToTab={tab => navigate(tabToPath(tab))}
        onOpenMyCA={() => setIsMyCAOpen(true)}
        onOpenUploadDoc={() => setIsUploadDocOpen(true)}
        onOpenAddTransaction={() => setIsAddTxnOpen(true)}
      />

      {/* Business Record Upload */}
      <RecordUploadModal
        isOpen={isUploadDocOpen}
        onClose={() => setIsUploadDocOpen(false)}
        onUploadSuccess={record => {
          setIsUploadDocOpen(false);
          notify({
            title: 'Record stored',
            description: `${record.name} was saved to Business Records for ${record.period.label}.`,
            action: currentTab !== 'documents' && can('records.view')
              ? { label: 'View business records', onClick: () => navigate(tabToPath('documents')) }
              : undefined
          });
        }}
      />

      {/* Add Transaction Modal */}
      <AddTransactionModal isOpen={isAddTxnOpen} onClose={() => setIsAddTxnOpen(false)} />

      {/* Add Business Modal */}
      <AddBusinessModal isOpen={isAddBusinessOpen} onClose={() => setIsAddBusinessOpen(false)} />

      {/* Global Search */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        morph={searchMorph}
        onClose={() => setIsSearchOpen(false)}
        onNavigateToTab={handleSelectTab}
        onOpenComplianceWorkflow={handleOpenWorkflowById}
        onNavigatePath={path => navigate(path)}
      />
    </div>
  );
};

/** Loads every section's code ahead of time (called while signing in). */
export function preloadPages(): Promise<unknown> {
  return Promise.all(Object.values(pages).map(page => page.preload().catch(() => undefined)));
}

export const AppShell: React.FC = () => (
  <ToastProvider>
    <ShellContent />
  </ToastProvider>
);
