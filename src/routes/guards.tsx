import React, { Suspense, lazy } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { LoadingState } from '../components/common/LoadingState';
import { useAuthGateDecision } from './authGate';
import { ROUTES } from '../constants/routes';

// Lazy-loaded so the initial bundle doesn't have to include every gate's
// page upfront (Login, Onboarding, Terms, and the whole authenticated shell).
const LoginPage = lazy(() => import('../pages/auth/LoginPage').then(m => ({ default: m.LoginPage })));
const OnboardingFlow = lazy(() => import('../pages/onboarding/OnboardingFlow').then(m => ({ default: m.OnboardingFlow })));
const TermsPage = lazy(() => import('../pages/legal/TermsPage').then(m => ({ default: m.TermsPage })));
const AppShell = lazy(() => import('../components/layout/AppShell').then(m => ({ default: m.AppShell })));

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
        onComplete={() => navigate(ROUTES.home, { replace: true })}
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
