import { MeasurementType } from '../../domain/enums/measurement-type.enum';

export class MeasurementRecordedEvent {
  constructor(
    public readonly patientId: string,
    public readonly measurementId: string,
    public readonly type: MeasurementType,
    public readonly value: number,
    public readonly unit: string,
    public readonly recordedAt: Date,
  ) {}
}
