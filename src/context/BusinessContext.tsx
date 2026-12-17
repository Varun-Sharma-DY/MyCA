import React, { ReactNode } from 'react';
import { Business, ComplianceItem, FilingSubmissionPayload } from '../types';
import { appStorageRepository } from '../repositories/appStorageRepository';
import { resourceCache } from '../hooks/resourceCache';
import { BusinessCoreProvider, useBusinessCore } from './business/BusinessCoreContext';
import { ComplianceProvider, useCompliance, ComplianceHealthMetrics } from './business/ComplianceContext';

export { useBusinessCore } from './business/BusinessCoreContext';
export { useCompliance } from './business/ComplianceContext';

interface BusinessContextType {
  businesses: Business[];
  activeBusiness: Business | null;
  isLoading: boolean;
  error: string | null;
  compliances: ComplianceItem[];
  healthMetrics: ComplianceHealthMetrics;
  activeWorkflowCompliance: ComplianceItem | null;
  openWorkflowModal: (item: ComplianceItem) => void;
  closeWorkflowModal: () => void;
  switchBusiness: (businessId: string) => Promise<void>;
  createBusiness: (data: Omit<Business, 'id' | 'createdAt' | 'updatedAt' | 'complianceHealthScore' | 'profileCompletionPercentage'>) => Promise<Business>;
  updateProfile: (updates: Partial<Business>) => Promise<void>;
  updateBusinessProfile: (updates: Partial<Business>) => Promise<void>;
  submitComplianceFiling: (payload: FilingSubmissionPayload) => Promise<void>;
  recordFiling: (payload: FilingSubmissionPayload) => Promise<void>;
  resetToDemoData: () => Promise<void>;
  refreshAll: () => Promise<void>;
}

/**
 * Compatibility provider: business-entity state and compliance state now
 * live in separate providers (context/business/*). Existing call sites keep
 * using <BusinessProvider> and useBusiness() unchanged.
 */
export const BusinessProvider: React.FC<{ children: ReactNode }> = ({ children }) => (
  <BusinessCoreProvider>
    <ComplianceProvider>{children}</ComplianceProvider>
  </BusinessCoreProvider>
);

/**
 * Compatibility hook: recombines the split contexts into the exact shape the
 * original BusinessContext exposed, so existing consumers need no changes.
 * New code should prefer useBusinessCore() / useCompliance() directly.
 */
export const useBusiness = (): BusinessContextType => {
  const core = useBusinessCore();
  const compliance = useCompliance();

  return {
    businesses: core.businesses,
    activeBusiness: core.activeBusiness,
    isLoading: core.isLoading || compliance.isLoading,
    error: core.error || compliance.error,
    compliances: compliance.compliances,
    healthMetrics: compliance.healthMetrics,
    activeWorkflowCompliance: compliance.activeWorkflowCompliance,
    openWorkflowModal: compliance.openWorkflowModal,
    closeWorkflowModal: compliance.closeWorkflowModal,
    switchBusiness: async (businessId: string) => {
      core.switchBusiness(businessId);
    },
    createBusiness: core.createBusiness,
    updateProfile: core.updateProfile,
    updateBusinessProfile: core.updateProfile,
    submitComplianceFiling: compliance.submitComplianceFiling,
    recordFiling: compliance.submitComplianceFiling,
    resetToDemoData: async () => {
      appStorageRepository.clearAll();
      resourceCache.clear();
      await core.refetchBusinesses();
    },
    refreshAll: async () => {
      await core.refetchBusinesses(core.activeBusiness?.id);
    }
  };
};
