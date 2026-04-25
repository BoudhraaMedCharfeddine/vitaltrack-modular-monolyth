import { VitalSign } from '../value-objects/vital-sign.value-object';
import { MeasurementType } from '../enums/measurement-type.enum';
import { MeasurementSource } from '../enums/measurement-source.enum';

export class Measurement {
  readonly id: string;
  readonly patientId: string;
  readonly type: MeasurementType;
  readonly vitalSign: VitalSign;
  readonly recordedAt: Date;
  readonly source: MeasurementSource;

  constructor(props: {
    id: string;
    patientId: string;
    type: MeasurementType;
    vitalSign: VitalSign;
    recordedAt: Date;
    source: MeasurementSource;
  }) {
    this.id = props.id;
    this.patientId = props.patientId;
    this.type = props.type;
    this.vitalSign = props.vitalSign;
    this.recordedAt = props.recordedAt;
    this.source = props.source;
  }
}
