import { AlertType } from '../enums/alert-type.enum';
import { AlertStatus } from '../enums/alert-status.enum';
import { MeasurementType } from '@modules/measurement';

export class Alert {
  readonly id: string;
  readonly patientId: string;
  readonly measurementId: string;
  readonly type: AlertType;
  readonly measurementType: MeasurementType;
  readonly observedValue: number;
  readonly threshold: number;
  status: AlertStatus;
  readonly triggeredAt: Date;
  acknowledgedAt: Date | null;

  constructor(props: {
    id: string;
    patientId: string;
    measurementId: string;
    type: AlertType;
    measurementType: MeasurementType;
    observedValue: number;
    threshold: number;
    status: AlertStatus;
    triggeredAt: Date;
    acknowledgedAt: Date | null;
  }) {
    this.id = props.id;
    this.patientId = props.patientId;
    this.measurementId = props.measurementId;
    this.type = props.type;
    this.measurementType = props.measurementType;
    this.observedValue = props.observedValue;
    this.threshold = props.threshold;
    this.status = props.status;
    this.triggeredAt = props.triggeredAt;
    this.acknowledgedAt = props.acknowledgedAt;
  }

  acknowledge(): void {
    this.status = AlertStatus.ACKNOWLEDGED;
    this.acknowledgedAt = new Date();
  }
}
