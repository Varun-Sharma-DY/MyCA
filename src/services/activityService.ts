import { activityRepository } from '../repositories/activityRepository';
import { RecentActivityItem } from '../types';

export const activityService = {
  async getRecentActivity(businessId: string): Promise<RecentActivityItem[]> {
    const res = await activityRepository.getRecentActivity(businessId);
    return res.data;
  },

  async getActivityLogs(businessId?: string): Promise<RecentActivityItem[]> {
    const res = await activityRepository.getRecentActivity(businessId || 'demo-b1');
    return res.data;
  }
};
