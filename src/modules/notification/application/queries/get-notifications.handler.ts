import { Injectable, Inject } from '@nestjs/common';
import { GetNotificationsQuery } from './get-notifications.query';
import {
  INotificationRepository,
  NOTIFICATION_REPOSITORY,
} from '../../domain/ports/notification-repository.port';
import { NotificationResponseDto } from '../dtos/notification-response.dto';

@Injectable()
export class GetNotificationsHandler {
  constructor(
    @Inject(NOTIFICATION_REPOSITORY)
    private readonly notificationRepository: INotificationRepository,
  ) {}

  async execute(query: GetNotificationsQuery): Promise<NotificationResponseDto[]> {
    const notifications = await this.notificationRepository.findByRecipient(query.recipientId);
    return notifications.map(NotificationResponseDto.fromDomain);
  }
}
