export enum NotificationType {
  GRADE_PUBLISHED = 'GRADE_PUBLISHED',
  GRADE_VALIDATED = 'GRADE_VALIDATED',
  GRADE_REJECTED = 'GRADE_REJECTED',
  REQUEST_PROCESSED = 'REQUEST_PROCESSED',
  DEADLINE_APPROACHING = 'DEADLINE_APPROACHING',
  TRANSCRIPT_AVAILABLE = 'TRANSCRIPT_AVAILABLE',
  SYSTEM_ALERT = 'SYSTEM_ALERT'
}

export interface Notification {
  id: string;
  userId: string;
  type: NotificationType;
  title: string;
  message: string;
  link?: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

