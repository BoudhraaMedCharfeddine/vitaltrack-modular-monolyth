import { MeasurementType } from '@modules/measurement';

export class EvaluateMeasurementCommand {
  constructor(
    public readonly patientId: string,
    public readonly measurementId: string,
    public readonly type: MeasurementType,
    public readonly value: number,
    public readonly unit: string,
    public readonly recordedAt: Date,
  ) {}
}
