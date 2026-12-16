import React, { useState, useEffect, Suspense, lazy } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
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

import { useBusiness } from '../../context/BusinessContext';
import { useAuth } from '../../context/AuthContext';
import { usePermissions } from '../../context/PermissionContext';
import { PermissionDeniedState } from '../common/PermissionDeniedState';
import { RequirePermission } from '../common/RequirePermission';
import type { Permission } from '../../types';
import { ComplianceItem } from '../../types';
import { documentService } from '../../services';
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

export const AppShell: React.FC = () => {
  const { compliances, recordFiling, activeBusiness } = useBusiness();
  const { logout } = useAuth();
  const { access, isResolving, can } = usePermissions();
  const location = useLocation();
  const navigate = useNavigate();

  // Navigation state — derived from the URL rather than local state, so
  // browser back/forward, refresh, and direct links all work naturally.
  const currentTab: NavTab = getNavTabFromPathname(location.pathname);
  const [showTerms, setShowTerms] = useState<boolean>(false);

  const handleSelectTab = (tab: NavTab) => {
    setShowTerms(false);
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

  const handleOpenWorkflowById = (complianceId: string) => {
    const item = compliances.find(c => c.id === complianceId);
    if (item) {
      setActiveWorkflowItem(item);
    }
  };

  const handleUploadDocumentSuccess = async (meta: any) => {
    await documentService.uploadDocument(activeBusiness?.id || 'demo-b1', meta);
  };

  if (!isResolving && !access.role) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <PermissionDeniedState
          title="You can't open this business right now"
          message={access.reason ?? 'You do not have access to this business.'}
          actionLabel="Sign out"
          onAction={logout}
        />
      </div>
    );
  }

  return (
    <div className="app-canvas flex h-screen bg-slate-100 overflow-hidden font-sans text-slate-800">
      {/* Desktop Sidebar */}
      <Sidebar
        currentTab={currentTab}
        onSelectTab={handleSelectTab}
        onOpenMyCA={() => setIsMyCAOpen(true)}
        onOpenAddBusiness={() => setIsAddBusinessOpen(true)}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <TopHeader
          onOpenMyCA={() => setIsMyCAOpen(true)}
          onOpenQuickAction={() => setIsQuickActionOpen(true)}
          onOpenSearch={() => setIsSearchOpen(true)}
          onNavigateToTab={handleSelectTab}
        />

        {/* Dynamic Page Scroll Area */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 md:p-8 pb-20 md:pb-8">
          <div className="max-w-7xl mx-auto">
            {showTerms ? (
              <TermsPage onBack={() => setShowTerms(false)} />
            ) : TAB_PERMISSION[currentTab] && !can(TAB_PERMISSION[currentTab]!) ? (
              <RequirePermission permission={TAB_PERMISSION[currentTab]!}><span /></RequirePermission>
            ) : (
              <ErrorBoundary resetKey={currentTab}>
              <Suspense fallback={<LoadingState message="Loading..." subMessage="" />}>
                {currentTab === 'home' && (
                  <HomePage
                    onNavigateToTab={tab => navigate(tabToPath(tab))}
                    onOpenWorkflow={item => setActiveWorkflowItem(item)}
                    onOpenMyCA={() => setIsMyCAOpen(true)}
                    onOpenQuickAction={() => setIsQuickActionOpen(true)}
                  />
                )}

                {currentTab === 'notices' && (
                  <NoticesPage onOpenComplianceWorkflow={handleOpenWorkflowById} />
                )}

                {currentTab === 'settings' && <SettingsPage />}

                {currentTab === 'compliance' && (
                  <CompliancePage
                    onOpenWorkflow={item => setActiveWorkflowItem(item)}
                    onOpenQuickAction={() => setIsQuickActionOpen(true)}
                    onNavigateToTab={tab => navigate(tabToPath(tab))}
                  />
                )}

                {currentTab === 'calendar' && (
                  <CalendarPage
                    onOpenWorkflowById={handleOpenWorkflowById}
                  />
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

                {currentTab === 'business' && (
                  <BusinessProfilePage />
                )}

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
          </div>
        </main>

        {/* Mobile Bottom Navigation */}
        <MobileBottomNav
          currentTab={currentTab}
          onSelectTab={handleSelectTab}
        />
      </div>

      {/* 8-Stage Guided Compliance Workflow Modal */}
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

      {/* Authoritative Business Record Upload Modal */}
      <RecordUploadModal
        isOpen={isUploadDocOpen}
        onClose={() => setIsUploadDocOpen(false)}
        onUploadSuccess={() => {
          setIsUploadDocOpen(false);
        }}
      />

      {/* Add Transaction Modal */}
      <AddTransactionModal
        isOpen={isAddTxnOpen}
        onClose={() => setIsAddTxnOpen(false)}
      />

      {/* Add Business Modal */}
      <AddBusinessModal
        isOpen={isAddBusinessOpen}
        onClose={() => setIsAddBusinessOpen(false)}
      />

      {/* Global Search */}
      <GlobalSearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onNavigateToTab={handleSelectTab}
        onOpenComplianceWorkflow={handleOpenWorkflowById}
      />
    </div>
  );
};
