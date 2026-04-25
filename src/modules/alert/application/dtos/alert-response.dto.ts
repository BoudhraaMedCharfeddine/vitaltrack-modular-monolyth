import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MeasurementType } from '@modules/measurement';
import { AlertType } from '../../domain/enums/alert-type.enum';
import { AlertStatus } from '../../domain/enums/alert-status.enum';
import { Alert } from '../../domain/entities/alert.entity';

export class AlertResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() patientId: string;
  @ApiProperty() measurementId: string;
  @ApiProperty({ enum: AlertType }) type: AlertType;
  @ApiProperty({ enum: MeasurementType }) measurementType: MeasurementType;
  @ApiProperty() observedValue: number;
  @ApiProperty() threshold: number;
  @ApiProperty({ enum: AlertStatus }) status: AlertStatus;
  @ApiProperty() triggeredAt: Date;
  @ApiPropertyOptional() acknowledgedAt: Date | null;

  static fromDomain(alert: Alert): AlertResponseDto {
    const dto = new AlertResponseDto();
    dto.id = alert.id;
    dto.patientId = alert.patientId;
    dto.measurementId = alert.measurementId;
    dto.type = alert.type;
    dto.measurementType = alert.measurementType;
    dto.observedValue = alert.observedValue;
    dto.threshold = alert.threshold;
    dto.status = alert.status;
    dto.triggeredAt = alert.triggeredAt;
    dto.acknowledgedAt = alert.acknowledgedAt;
    return dto;
  }
}
