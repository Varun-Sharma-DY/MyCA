import React, { Suspense, lazy } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LoadingState } from '../components/common/LoadingState';
import { useAuthGateDecision } from './authGate';
import { ROUTES } from '../constants/routes';
import { markArrival } from '../components/layout/arrival';

// Lazy-loaded so the initial bundle doesn't have to include every gate's
// page upfront (Login, Onboarding, Terms, and the whole authenticated shell).
const LoginPage = lazy(() => import('../pages/auth/LoginPage').then(m => ({ default: m.LoginPage })));
const OnboardingFlow = lazy(() => import('../pages/onboarding/OnboardingFlow').then(m => ({ default: m.OnboardingFlow })));
const TermsPage = lazy(() => import('../pages/legal/TermsPage').then(m => ({ default: m.TermsPage })));
const loadShell = () => import('../components/layout/AppShell');
const AppShell = lazy(() => loadShell().then(m => ({ default: m.AppShell })));

/**
 * While someone is on the sign-in or onboarding screen, fetch the workspace
 * and its sections in the background, so arriving in it shows a ready page
 * rather than a loading state.
 */
function usePrefetchWorkspace(): void {
  React.useEffect(() => {
    const start = () => { loadShell().then(m => m.preloadPages()).catch(() => undefined); };
    const w = window as Window & { requestIdleCallback?: (cb: () => void, o?: { timeout: number }) => number; cancelIdleCallback?: (id: number) => void };
    if (w.requestIdleCallback) {
      const id = w.requestIdleCallback(start, { timeout: 2500 });
      return () => w.cancelIdleCallback?.(id);
    }
    const t = window.setTimeout(start, 1200);
    return () => window.clearTimeout(t);
  }, []);
}

const InitializingScreen: React.FC = () => (
  <LoadingState
    fullscreen
    message="Initializing MyCA Compliance OS..."
    subMessage="Verifying session security and regulatory registers"
  />
);

/** Renders the standalone Terms/Privacy document — reachable from anywhere (Login, Onboarding), no auth required. */
export const TermsPeekRoute: React.FC<{ tab: 'TERMS' | 'PRIVACY' }> = ({ tab }) => {
  const navigate = useNavigate();
  return (
    <Suspense fallback={<InitializingScreen />}>
      <TermsPage initialTab={tab} onBack={() => navigate(-1)} />
    </Suspense>
  );
};

/** `/login` — only reachable while unauthenticated; otherwise sends the user to wherever they actually belong. */
export const LoginRoute: React.FC = () => {
  const decision = useAuthGateDecision();
  const navigate = useNavigate();
  usePrefetchWorkspace();

  if (decision === 'LOADING') return <InitializingScreen />;
  if (decision !== 'REQUIRE_LOGIN') return <Navigate to={ROUTES.home} replace />;

  return (
    <Suspense fallback={<InitializingScreen />}>
      <LoginPage
        onOpenTerms={() => navigate(ROUTES.terms)}
        onOpenPrivacy={() => navigate(ROUTES.privacy)}
      />
    </Suspense>
  );
};

/** `/onboarding` — only reachable once authenticated + terms accepted, but not yet onboarded. */
export const OnboardingRoute: React.FC = () => {
  const decision = useAuthGateDecision();
  const navigate = useNavigate();
  usePrefetchWorkspace();

  if (decision === 'LOADING') return <InitializingScreen />;
  if (decision === 'REQUIRE_LOGIN') return <Navigate to={ROUTES.login} replace />;
  if (decision === 'REQUIRE_TERMS') {
    return (
      <Suspense fallback={<InitializingScreen />}>
        <TermsPage isMandatoryConsent onConsentCompleted={() => { /* consent recorded in AuthContext */ }} />
      </Suspense>
    );
  }
  if (decision === 'READY') return <Navigate to={ROUTES.home} replace />;

  return (
    <Suspense fallback={<InitializingScreen />}>
      <OnboardingFlow
        onComplete={() => { markArrival(); navigate(ROUTES.home, { replace: true }); }}
        onOpenTerms={() => navigate(ROUTES.terms)}
        onOpenPrivacy={() => navigate(ROUTES.privacy)}
      />
    </Suspense>
  );
};

/** Everything under the authenticated shell (`/`, `/compliance`, `/documents`, ...). */
export const AppShellGate: React.FC = () => {
  const decision = useAuthGateDecision();

  if (decision === 'LOADING') return <InitializingScreen />;
  if (decision === 'REQUIRE_LOGIN') return <Navigate to={ROUTES.login} replace />;
  if (decision === 'REQUIRE_TERMS') {
    return (
      <Suspense fallback={<InitializingScreen />}>
        <TermsPage isMandatoryConsent onConsentCompleted={() => { /* consent recorded in AuthContext */ }} />
      </Suspense>
    );
  }
  if (decision === 'REQUIRE_ONBOARDING') return <Navigate to={ROUTES.onboarding} replace />;

  return (
    <Suspense fallback={<InitializingScreen />}>
      <AppShell />
    </Suspense>
  );
};
