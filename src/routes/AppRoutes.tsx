import React from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { ROUTES } from '../constants/routes';
import { ErrorBoundary } from '../components/common/ErrorBoundary';
import { LoginRoute, OnboardingRoute, AppShellGate, TermsPeekRoute } from './guards';

/**
 * Top-level route table. Everything under the authenticated shell (the 7
 * NavTab pages, plus their :id deep-link forms) is handled inside AppShell
 * itself via a single wildcard — see AppShell.tsx and routes/navTab.ts.
 */
export const AppRoutes: React.FC = () => {
  const location = useLocation();

  return (
    <ErrorBoundary resetKey={location.pathname}>
      <Routes>
        <Route path={ROUTES.terms} element={<TermsPeekRoute tab="TERMS" />} />
        <Route path={ROUTES.privacy} element={<TermsPeekRoute tab="PRIVACY" />} />
        <Route path={ROUTES.login} element={<LoginRoute />} />
        <Route path={ROUTES.onboarding} element={<OnboardingRoute />} />
        <Route path="/*" element={<AppShellGate />} />
      </Routes>
    </ErrorBoundary>
  );
};
