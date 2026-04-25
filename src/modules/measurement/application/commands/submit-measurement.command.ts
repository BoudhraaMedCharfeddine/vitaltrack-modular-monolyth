import { MeasurementType } from '../../domain/enums/measurement-type.enum';
import { MeasurementSource } from '../../domain/enums/measurement-source.enum';

export class SubmitMeasurementCommand {
  constructor(
    public readonly patientId: string,
    public readonly type: MeasurementType,
    public readonly value: number,
    public readonly source: MeasurementSource,
    public readonly recordedAt: Date,
  ) {}
}
