import { activityRepository } from '../repositories/activityRepository';
import { NotificationItem } from '../types';

export const notificationService = {
  async getNotifications(): Promise<NotificationItem[]> {
    const res = await activityRepository.getNotifications();
    return res.data;
  },

  async markAsRead(id: string): Promise<void> {
    await activityRepository.markNotificationRead(id);
  }
};
