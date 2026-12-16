import React, { useState, useEffect, useLayoutEffect, useRef, useCallback, Suspense, lazy } from 'react';
import { Routes, Route, useLocation, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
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
import { PAGE_VARIANTS, REDUCED_PAGE_VARIANTS } from '../ui/motionTokens';

import { useBusiness } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import { usePermissions } from '../../context/PermissionContext';
import { PermissionDeniedState } from '../common/PermissionDeniedState';
import { RequirePermission } from '../common/RequirePermission';
import type { Permission } from '../../types';
import { ComplianceItem } from '../../types';
import { recentRepository } from '../../repositories/recentRepository';
import { getNavTabFromPathname, tabToPath } from '../../routes/navTab';

// Tab pages are code-split out of the initial bundle, then preloaded as soon
// as the shell mounts (see useEffect below). React Router runs navigations
// as transitions, which keep the previous page on screen while a lazy chunk
// loads — without preloading, a first click on a tab would appear to do
// nothing until its chunk arrived. Preloading keeps tab switches instant.
const pageLoaders = {
  home: () => import('../../pages/home/HomePage'),
  compliance: () => import('../../pages/compliance/CompliancePage'),
  calendar: () => import('../../pages/calendar/CalendarPage'),
  documents: () => import('../../pages/documents/DocumentsPage'),
  business: () => import('../../pages/business/BusinessProfilePage'),
  more: () => import('../../pages/more/MorePage'),
  guide: () => import('../../pages/guide/GuidePage'),
  notices: () => import('../../pages/notices/NoticesPage'),
  settings: () => import('../../pages/settings/SettingsPage'),
  integrations: () => import('../integrations/AccountingSoftwareView')
};

const HomePage = lazy(() => pageLoaders.home().then(m => ({ default: m.HomePage })));
const CompliancePage = lazy(() => pageLoaders.compliance().then(m => ({ default: m.CompliancePage })));
const CalendarPage = lazy(() => pageLoaders.calendar().then(m => ({ default: m.CalendarPage })));
const DocumentsPage = lazy(() => pageLoaders.documents().then(m => ({ default: m.DocumentsPage })));
const BusinessProfilePage = lazy(() => pageLoaders.business().then(m => ({ default: m.BusinessProfilePage })));
const NoticesPage = lazy(() => pageLoaders.notices().then(m => ({ default: m.NoticesPage })));
const SettingsPage = lazy(() => pageLoaders.settings().then(m => ({ default: m.SettingsPage })));
const MorePage = lazy(() => pageLoaders.more().then(m => ({ default: m.MorePage })));
const GuidePage = lazy(() => pageLoaders.guide().then(m => ({ default: m.GuidePage })));
const AccountingSoftwareView = lazy(() => pageLoaders.integrations().then(m => ({ default: m.AccountingSoftwareView })));

const TAB_PERMISSION: Partial<Record<NavTab, Permission>> = {
  compliance: 'compliance.view',
  calendar: 'compliance.view',
  documents: 'records.view',
  integrations: 'integrations.view'
};

/**
 * Restores each section's scroll position when the user comes back to it,
 * and starts new sections at the top. Positions live in memory for the session.
 */
function useSectionScrollMemory(scrollRef: React.RefObject<HTMLElement | null>, pathKey: string) {
  const positions = useRef(new Map<string, number>());
  const current = useRef(pathKey);
  current.current = pathKey;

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

  /** Called when the incoming section has mounted. Retries briefly while async content fills in. */
  const restore = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const target = positions.current.get(current.current) ?? 0;
    el.scrollTop = target;
    if (target === 0) return;
    let tries = 0;
    const retry = () => {
      if (!scrollRef.current || tries++ > 8) return;
      if (Math.abs(scrollRef.current.scrollTop - target) > 2) {
        scrollRef.current.scrollTop = target;
        window.setTimeout(retry, 60);
      }
    };
    window.setTimeout(retry, 60);
  }, [scrollRef]);

  return restore;
}

/** Mount hook for the incoming page, so scroll is restored before the user sees it. */
const OnMount: React.FC<{ run: () => void; children: React.ReactNode }> = ({ run, children }) => {
  useLayoutEffect(() => { run(); }, []); // eslint-disable-line react-hooks/exhaustive-deps
  return <>{children}</>;
};

const ShellContent: React.FC = () => {
  const { compliances, recordFiling, activeBusiness } = useBusiness();
  const { logout, user } = useAuth();
  const { access, isResolving, can } = usePermissions();
  const location = useLocation();
  const navigate = useNavigate();
  const reduce = useReducedMotion();
  const { notify } = useToast();
  const mainRef = useRef<HTMLElement>(null);

  // Navigation state — derived from the URL rather than local state, so
  // browser back/forward, refresh, and direct links all work naturally.
  const currentTab: NavTab = getNavTabFromPathname(location.pathname);
  const [showTerms, setShowTerms] = useState<boolean>(false);
  // Settings sections and notice deep links share their section's scroll memory.
  const restoreScroll = useSectionScrollMemory(mainRef, currentTab);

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
    Object.values(pageLoaders).forEach(load => {
      load().catch(() => {
        // A failed preload is harmless: the tab's own lazy load retries on
        // first visit and the ErrorBoundary below handles a genuine failure.
      });
    });
  }, []);

  // Dialog & Drawer state
  const [isMyCAOpen, setIsMyCAOpen] = useState(false);
  const [isQuickActionOpen, setIsQuickActionOpen] = useState(false);
  const [isUploadDocOpen, setIsUploadDocOpen] = useState(false);
  const [isAddTxnOpen, setIsAddTxnOpen] = useState(false);
  const [isAddBusinessOpen, setIsAddBusinessOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [activeWorkflowItem, setActiveWorkflowItem] = useState<ComplianceItem | null>(null);

  // Global search shortcut: Ctrl/⌘+K anywhere, or "/" when not typing.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing = !!target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName));
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setIsSearchOpen(open => !open);
      } else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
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

  const tabLocked = !!TAB_PERMISSION[currentTab] && !can(TAB_PERMISSION[currentTab]!);
  const pageKey = showTerms ? 'terms' : currentTab;

  return (
    <div className="app-canvas flex h-dvh overflow-hidden font-sans text-slate-800">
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
          onOpenSearch={() => setIsSearchOpen(true)}
          onNavigateToTab={handleSelectTab}
          currentTab={currentTab}
          isSearchOpen={isSearchOpen}
        />

        {/* Page scroll area */}
        <main
          ref={mainRef}
          id="main-content"
          tabIndex={-1}
          className="flex-1 overflow-y-auto overflow-x-hidden px-4 pb-28 pt-5 outline-none sm:px-6 sm:pt-7 md:px-8 md:pb-12 [scrollbar-gutter:stable]"
        >
          <div className="relative mx-auto max-w-7xl">
            {/* Outgoing and incoming pages cross-fade: the new page mounts at once
                (no waiting for the old one to leave) while the old one fades out. */}
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={pageKey}
                variants={reduce ? REDUCED_PAGE_VARIANTS : PAGE_VARIANTS}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {/* The outgoing page keeps the location it was rendered for while it
                    animates out; otherwise it would react to the new URL (e.g.
                    Settings redirecting an unknown section) mid-transition. */}
                <Routes location={location}>
                <Route path="*" element={
                <OnMount run={restoreScroll}>
                  {showTerms ? (
                    <TermsPage embedded onBack={() => setShowTerms(false)} />
                  ) : tabLocked ? (
                    <RequirePermission permission={TAB_PERMISSION[currentTab]!}><span /></RequirePermission>
                  ) : (
                    <ErrorBoundary resetKey={currentTab}>
                      <Suspense fallback={<LoadingState message="Loading this section…" subMessage="" />}>
                        {currentTab === 'home' && (
                          <HomePage
                            onNavigateToTab={tab => navigate(tabToPath(tab))}
                            onOpenWorkflow={openWorkflow}
                            onOpenMyCA={() => setIsMyCAOpen(true)}
                            onOpenQuickAction={() => setIsQuickActionOpen(true)}
                            onOpenUpload={() => setIsUploadDocOpen(true)}
                          />
                        )}

                        {currentTab === 'notices' && (
                          <NoticesPage onOpenComplianceWorkflow={handleOpenWorkflowById} />
                        )}

                        {currentTab === 'settings' && <SettingsPage />}

                        {currentTab === 'compliance' && (
                          <CompliancePage
                            onOpenWorkflow={openWorkflow}
                            onOpenQuickAction={() => setIsQuickActionOpen(true)}
                            onNavigateToTab={tab => navigate(tabToPath(tab))}
                          />
                        )}

                        {currentTab === 'calendar' && (
                          <CalendarPage onOpenWorkflowById={handleOpenWorkflowById} />
                        )}

                        {currentTab === 'documents' && (
                          <DocumentsPage
                            onOpenUpload={() => setIsUploadDocOpen(true)}
                            onNavigateToBusinessProfile={() => navigate(tabToPath('business'))}
                            onNavigateToIntegrations={() => navigate(tabToPath('integrations'))}
                            onOpenComplianceWorkflow={handleOpenWorkflowById}
                          />
                        )}

                        {currentTab === 'integrations' && (
                          <AccountingSoftwareView
                            onNavigateToBusinessProfile={() => navigate(tabToPath('business'))}
                            onNavigateToRecordsRepository={() => navigate(tabToPath('documents'))}
                          />
                        )}

                        {currentTab === 'business' && <BusinessProfilePage />}

                        {currentTab === 'guide' && <GuidePage />}

                        {currentTab === 'more' && (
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
                </OnMount>
                } />
                </Routes>
              </motion.div>
            </AnimatePresence>
          </div>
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
        onClose={() => setIsSearchOpen(false)}
        onNavigateToTab={handleSelectTab}
        onOpenComplianceWorkflow={handleOpenWorkflowById}
        onNavigatePath={path => navigate(path)}
      />
    </div>
  );
};

export const AppShell: React.FC = () => (
  <ToastProvider>
    <ShellContent />
  </ToastProvider>
);
