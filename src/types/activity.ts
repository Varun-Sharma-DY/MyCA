export type ActivityType = 'FILING' | 'PAYMENT' | 'DOCUMENT_UPLOAD' | 'PROFILE_UPDATE' | 'TASK_COMPLETED';

export interface RecentActivityItem {
  id: string;
  businessId: string;
  type: ActivityType;
  title: string;
  description: string;
  timestamp: string;
  userFullName: string;
  amount?: number;
  acknowledgementNumber?: string;
  complianceCode?: string;
  documentId?: string;
}

export type ActivityLogItem = RecentActivityItem;

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: 'URGENT' | 'DEADLINE' | 'SYSTEM' | 'SUCCESS';
  timestamp: string;
  read: boolean;
  link?: string;
}
