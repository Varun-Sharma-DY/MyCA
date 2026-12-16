import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Business } from '../../types';
import { businessService } from '../../services';
import { useAuth } from '../AuthContext';

export interface BusinessCoreContextType {
  businesses: Business[];
  activeBusiness: Business | null;
  isLoading: boolean;
  error: string | null;
  /**
   * Increments every time the businesses list is (re)fetched. Lets dependent
   * contexts (ComplianceContext) re-sync even when the active business id is
   * unchanged — e.g. after "reset demo data" restores the same demo business.
   */
  businessDataVersion: number;
  switchBusiness: (businessId: string) => void;
  createBusiness: (data: Omit<Business, 'id' | 'createdAt' | 'updatedAt' | 'complianceHealthScore' | 'profileCompletionPercentage'>) => Promise<Business>;
  updateProfile: (updates: Partial<Business>) => Promise<void>;
  /** Merges `patch` into the current activeBusiness (e.g. a health-score update from ComplianceContext). */
  patchActiveBusiness: (patch: Partial<Business>) => void;
  /** Re-fetches the businesses list and resolves which one becomes active. Returns the resolved id (if any). */
  refetchBusinesses: (preferredBizId?: string) => Promise<string | undefined>;
}

const BusinessCoreContext = createContext<BusinessCoreContextType | undefined>(undefined);

/**
 * Owns business-entity state only (the list of businesses, which one is
 * active, and CRUD on business profiles). Split out of the original
 * BusinessContext so compliance state (ComplianceContext.tsx) doesn't have
 * to grow inside the same file/provider as this does. See BusinessContext.tsx
 * for the compatibility facade that recombines both for existing consumers.
 */
export const BusinessCoreProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { user } = useAuth();
  const [businesses, setBusinesses] = useState<Business[]>([]);
  const [activeBusiness, setActiveBusiness] = useState<Business | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [businessDataVersion, setBusinessDataVersion] = useState<number>(0);

  const refetchBusinesses = async (preferredBizId?: string): Promise<string | undefined> => {
    setIsLoading(true);
    setError(null);
    try {
      const bizList = await businessService.getBusinesses();
      setBusinesses(bizList);

      let targetBiz = bizList[0] || null;
      if (preferredBizId) {
        const found = bizList.find(b => b.id === preferredBizId);
        if (found) targetBiz = found;
      } else if (user?.currentBusinessId) {
        const found = bizList.find(b => b.id === user.currentBusinessId);
        if (found) targetBiz = found;
      }

      setActiveBusiness(targetBiz);
      setBusinessDataVersion(v => v + 1);
      return targetBiz?.id;
    } catch (err: any) {
      setError(err?.message || 'Failed to load business compliance records');
      setBusinessDataVersion(v => v + 1);
      return undefined;
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refetchBusinesses();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const switchBusiness = (businessId: string) => {
    const selected = businesses.find(b => b.id === businessId);
    if (!selected) return;
    setActiveBusiness(selected);
  };

  const createBusiness = async (data: Omit<Business, 'id' | 'createdAt' | 'updatedAt' | 'complianceHealthScore' | 'profileCompletionPercentage'>) => {
    setIsLoading(true);
    try {
      const created = await businessService.createBusiness(data);
      await refetchBusinesses(created.id);
      return created;
    } finally {
      setIsLoading(false);
    }
  };

  const updateProfile = async (updates: Partial<Business>) => {
    if (!activeBusiness) return;
    try {
      const updated = await businessService.updateProfile(activeBusiness.id, updates);
      setActiveBusiness(updated);
      setBusinesses(prev => prev.map(b => b.id === updated.id ? updated : b));
    } catch (err: any) {
      setError(err?.message || 'Failed to update profile');
      throw err;
    }
  };

  const patchActiveBusiness = (patch: Partial<Business>) => {
    setActiveBusiness(prev => prev ? { ...prev, ...patch } : null);
  };

  return (
    <BusinessCoreContext.Provider
      value={{
        businesses,
        activeBusiness,
        isLoading,
        error,
        businessDataVersion,
        switchBusiness,
        createBusiness,
        updateProfile,
        patchActiveBusiness,
        refetchBusinesses
      }}
    >
      {children}
    </BusinessCoreContext.Provider>
  );
};

export const useBusinessCore = (): BusinessCoreContextType => {
  const context = useContext(BusinessCoreContext);
  if (!context) {
    throw new Error('useBusinessCore must be used within a BusinessCoreProvider');
  }
  return context;
};
