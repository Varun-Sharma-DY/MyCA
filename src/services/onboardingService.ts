import { onboardingRepository } from '../repositories/onboardingRepository';
import { OnboardingDraft, Business, User } from '../types';

export const onboardingService = {
  async getDraft(userId: string): Promise<OnboardingDraft | null> {
    const res = await onboardingRepository.getDraft(userId);
    return res.data;
  },

  async saveDraft(draft: OnboardingDraft): Promise<boolean> {
    const res = await onboardingRepository.saveDraft(draft);
    return res.data.success;
  },

  async completeOnboarding(draft: OnboardingDraft): Promise<{ business: Business; user: User }> {
    const res = await onboardingRepository.complete(draft);
    return res.data;
  }
};
