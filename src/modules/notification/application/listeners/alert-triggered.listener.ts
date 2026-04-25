import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { AlertTriggeredEvent } from '@modules/alert';
import { SendAlertNotificationHandler } from '../commands/send-alert-notification.handler';
import { SendAlertNotificationCommand } from '../commands/send-alert-notification.command';

@Injectable()
export class AlertTriggeredListener {
  constructor(private readonly sendNotificationHandler: SendAlertNotificationHandler) {}

  @OnEvent('alert.triggered')
  async handleAlertTriggered(event: AlertTriggeredEvent): Promise<void> {
    await this.sendNotificationHandler.execute(
      new SendAlertNotificationCommand(
        event.alertId,
        event.patientId,
        event.type,
        event.measurementType,
        event.observedValue,
        event.threshold,
      ),
    );
  }
}
