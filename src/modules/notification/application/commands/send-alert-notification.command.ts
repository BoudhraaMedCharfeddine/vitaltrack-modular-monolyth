import { MeasurementType } from '@modules/measurement';
import { AlertType } from '@modules/alert';

export class SendAlertNotificationCommand {
  constructor(
    public readonly alertId: string,
    public readonly patientId: string,
    public readonly alertType: AlertType,
    public readonly measurementType: MeasurementType,
    public readonly observedValue: number,
    public readonly threshold: number,
  ) {}
}
