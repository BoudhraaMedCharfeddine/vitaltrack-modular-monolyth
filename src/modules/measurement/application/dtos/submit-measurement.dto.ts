import { ApiProperty } from '@nestjs/swagger';
import { IsUUID, IsEnum, IsNumber, IsDateString } from 'class-validator';
import { MeasurementType } from '../../domain/enums/measurement-type.enum';
import { MeasurementSource } from '../../domain/enums/measurement-source.enum';

export class SubmitMeasurementDto {
  @ApiProperty()
  @IsUUID()
  patientId: string;

  @ApiProperty({ enum: MeasurementType })
  @IsEnum(MeasurementType)
  type: MeasurementType;

  @ApiProperty()
  @IsNumber()
  value: number;

  @ApiProperty({ enum: MeasurementSource })
  @IsEnum(MeasurementSource)
  source: MeasurementSource;

  @ApiProperty({ example: '2024-01-15T10:30:00Z' })
  @IsDateString()
  recordedAt: string;
}
