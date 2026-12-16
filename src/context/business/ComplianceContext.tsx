import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';
import { ComplianceItem, FilingSubmissionPayload } from '../../types';
import { complianceService } from '../../services';
import { useBusinessCore } from './BusinessCoreContext';

export interface ComplianceHealthMetrics {
  score: number;
  overdueCount: number;
  dueSoonCount: number;
  upcomingCount: number;
  completedCount: number;
}

export interface ComplianceContextType {
  compliances: ComplianceItem[];
  healthMetrics: ComplianceHealthMetrics;
  isLoading: boolean;
  error: string | null;
  activeWorkflowCompliance: ComplianceItem | null;
  openWorkflowModal: (item: ComplianceItem) => void;
  closeWorkflowModal: () => void;
  submitComplianceFiling: (payload: FilingSubmissionPayload) => Promise<void>;
}

const ComplianceContext = createContext<ComplianceContextType | undefined>(undefined);

const NO_BUSINESS = '__none__';

/**
 * Owns compliance-obligation state for the currently active business.
 *
 * Compliances are keyed to the exact business load they belong to
 * (`businessDataVersion` + active business id from BusinessCoreContext).
 * `isLoading` is derived — true whenever the loaded key doesn't match the
 * current key — rather than set inside an effect. That keeps it true in the
 * same render the active business changes, so there's never a frame where
 * businesses are ready but compliances silently aren't (which would briefly
 * mount the app shell with empty data).
 */
export const ComplianceProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { activeBusiness, businessDataVersion, patchActiveBusiness } = useBusinessCore();
  const [compliances, setCompliances] = useState<ComplianceItem[]>([]);
  const [loadedKey, setLoadedKey] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [activeWorkflowCompliance, setActiveWorkflowCompliance] = useState<ComplianceItem | null>(null);

  const businessId = activeBusiness?.id;
  const currentKey = `${businessDataVersion}:${businessId ?? NO_BUSINESS}`;
  const latestRequestedKey = useRef<string>(currentKey);

  useEffect(() => {
    const requestKey = currentKey;
    latestRequestedKey.current = requestKey;

    if (!businessId) {
      setCompliances([]);
      setLoadedKey(requestKey);
      return;
    }

    setError(null);
    complianceService.getCompliances(businessId)
      .then(compList => {
        if (latestRequestedKey.current !== requestKey) return; // superseded by a newer request
        setCompliances(compList);
      })
      .catch((err: any) => {
        if (latestRequestedKey.current !== requestKey) return;
        setError(err?.message || 'Failed to load business compliance records');
      })
      .finally(() => {
        if (latestRequestedKey.current !== requestKey) return;
        setLoadedKey(requestKey);
      });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentKey]);

  const isLoading = loadedKey !== currentKey;

  const submitComplianceFiling = async (payload: FilingSubmissionPayload) => {
    if (!activeBusiness) return;
    try {
      const updated = await complianceService.submitFiling(payload);
      setCompliances(prev => prev.map(c => c.id === updated.id ? updated : c));
      if (activeWorkflowCompliance?.id === updated.id) {
        setActiveWorkflowCompliance(updated);
      }
      // Update health score
      const updatedList = compliances.map(c => c.id === updated.id ? updated : c);
      const newHealth = complianceService.calculateComplianceHealth(updatedList);
      patchActiveBusiness({ complianceHealthScore: newHealth.score });
    } catch (err: any) {
      setError(err?.message || 'Submission failed');
      throw err;
    }
  };

  const openWorkflowModal = (item: ComplianceItem) => {
    setActiveWorkflowCompliance(item);
  };

  const closeWorkflowModal = () => {
    setActiveWorkflowCompliance(null);
  };

  const healthMetrics = complianceService.calculateComplianceHealth(compliances);

  return (
    <ComplianceContext.Provider
      value={{
        compliances,
        healthMetrics,
        isLoading,
        error,
        activeWorkflowCompliance,
        openWorkflowModal,
        closeWorkflowModal,
        submitComplianceFiling
      }}
    >
      {children}
    </ComplianceContext.Provider>
  );
};

export const useCompliance = (): ComplianceContextType => {
  const context = useContext(ComplianceContext);
  if (!context) {
    throw new Error('useCompliance must be used within a ComplianceProvider');
  }
  return context;
};
