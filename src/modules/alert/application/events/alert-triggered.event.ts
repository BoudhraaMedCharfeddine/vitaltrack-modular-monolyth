import { MeasurementType } from '@modules/measurement';
import { AlertType } from '../../domain/enums/alert-type.enum';

export class AlertTriggeredEvent {
  constructor(
    public readonly alertId: string,
    public readonly patientId: string,
    public readonly measurementId: string,
    public readonly type: AlertType,
    public readonly measurementType: MeasurementType,
    public readonly observedValue: number,
    public readonly threshold: number,
    public readonly triggeredAt: Date,
  ) {}
}
