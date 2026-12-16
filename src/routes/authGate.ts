import { useAuth } from '../context/AuthContext';
import { useBusiness } from '../context/BusinessContext';

export type AuthGateDecision =
  | 'LOADING'
  | 'REQUIRE_LOGIN'
  | 'REQUIRE_TERMS'
  | 'REQUIRE_ONBOARDING'
  | 'READY';

/**
 * Single source of truth for the app's access precedence, extracted verbatim
 * from App.tsx's original MainContent gating chain:
 * loading -> unauthenticated -> terms not accepted -> onboarding incomplete -> ready.
 * Route guards in guards.tsx branch on this instead of nesting `if` returns.
 */
export function useAuthGateDecision(): AuthGateDecision {
  const { isAuthenticated, termsAccepted, onboardingCompleted, isLoading: authLoading } = useAuth();
  const { businesses, isLoading: businessLoading } = useBusiness();

  if (authLoading || (isAuthenticated && termsAccepted && onboardingCompleted && businessLoading)) {
    return 'LOADING';
  }

  if (!isAuthenticated) {
    return 'REQUIRE_LOGIN';
  }

  if (!termsAccepted) {
    return 'REQUIRE_TERMS';
  }

  if (!onboardingCompleted || businesses.length === 0) {
    return 'REQUIRE_ONBOARDING';
  }

  return 'READY';
}
