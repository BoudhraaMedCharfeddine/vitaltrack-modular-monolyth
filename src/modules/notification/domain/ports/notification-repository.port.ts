import { Notification } from '../entities/notification.entity';

export interface INotificationRepository {
  save(notification: Notification): Promise<void>;
  findByRecipient(recipientId: string): Promise<Notification[]>;
}

export const NOTIFICATION_REPOSITORY = 'NOTIFICATION_REPOSITORY';
