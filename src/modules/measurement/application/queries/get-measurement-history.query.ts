import { MeasurementType } from '../../domain/enums/measurement-type.enum';

export class GetMeasurementHistoryQuery {
  constructor(
    public readonly patientId: string,
    public readonly type?: MeasurementType,
    public readonly from?: Date,
    public readonly to?: Date,
  ) {}
}
