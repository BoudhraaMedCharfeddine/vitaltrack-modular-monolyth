import { Injectable, Inject, Logger } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { SendAlertNotificationCommand } from './send-alert-notification.command';
import {
  INotificationRepository,
  NOTIFICATION_REPOSITORY,
} from '../../domain/ports/notification-repository.port';
import { Notification } from '../../domain/entities/notification.entity';
import { RecipientType } from '../../domain/enums/recipient-type.enum';
import { NotificationChannel } from '../../domain/enums/notification-channel.enum';
import { NotificationStatus } from '../../domain/enums/notification-status.enum';
import { PatientPublicService } from '@modules/patient';

@Injectable()
export class SendAlertNotificationHandler {
  private readonly logger = new Logger(SendAlertNotificationHandler.name);

  constructor(
    @Inject(NOTIFICATION_REPOSITORY)
    private readonly notificationRepository: INotificationRepository,
    private readonly patientPublicService: PatientPublicService,
  ) {}

  async execute(command: SendAlertNotificationCommand): Promise<void> {
    const patient = await this.patientPublicService.findById(command.patientId);
    const patientName = patient?.fullName ?? 'Patient inconnu';

    const subject = `[${command.alertType}] Alerte ${command.measurementType}`;
    const body =
      `Patient: ${patientName} | ` +
      `Valeur observée: ${command.observedValue} | ` +
      `Seuil: ${command.threshold} | ` +
      `Alerte ID: ${command.alertId}`;

    const notification = new Notification({
      id: uuidv4(),
      recipientId: command.patientId,
      recipientType: RecipientType.PATIENT,
      channel: NotificationChannel.IN_APP,
      subject,
      body,
      status: NotificationStatus.SENT,
      sentAt: new Date(),
    });

    await this.notificationRepository.save(notification);
    this.logger.log(`[NOTIFICATION] ${subject} — ${body}`);
  }
}
