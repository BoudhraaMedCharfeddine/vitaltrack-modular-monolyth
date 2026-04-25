import { ApiProperty } from '@nestjs/swagger';
import { MeasurementType } from '../../domain/enums/measurement-type.enum';
import { MeasurementSource } from '../../domain/enums/measurement-source.enum';
import { Measurement } from '../../domain/entities/measurement.entity';

export class MeasurementResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() patientId: string;
  @ApiProperty({ enum: MeasurementType }) type: MeasurementType;
  @ApiProperty() value: number;
  @ApiProperty() unit: string;
  @ApiProperty({ enum: MeasurementSource }) source: MeasurementSource;
  @ApiProperty() recordedAt: Date;

  static fromDomain(m: Measurement): MeasurementResponseDto {
    const dto = new MeasurementResponseDto();
    dto.id = m.id;
    dto.patientId = m.patientId;
    dto.type = m.type;
    dto.value = m.vitalSign.value;
    dto.unit = m.vitalSign.unit;
    dto.source = m.source;
    dto.recordedAt = m.recordedAt;
    return dto;
  }
}
