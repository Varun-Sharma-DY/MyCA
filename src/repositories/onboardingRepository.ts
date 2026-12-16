/**
 * Onboarding draft data-access boundary. See authRepository.ts for the rationale.
 */
import { apiClient } from '../api/client';

export const onboardingRepository = apiClient.onboarding;
