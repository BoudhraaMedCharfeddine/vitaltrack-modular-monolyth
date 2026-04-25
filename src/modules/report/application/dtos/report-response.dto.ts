import { ApiProperty } from '@nestjs/swagger';
import { Report, ReportSummary } from '../../domain/entities/report.entity';

export class ReportResponseDto {
  @ApiProperty() id: string;
  @ApiProperty() patientId: string;
  @ApiProperty() year: number;
  @ApiProperty() month: number;
  @ApiProperty() generatedAt: Date;
  @ApiProperty() summary: ReportSummary;

  static fromDomain(report: Report): ReportResponseDto {
    const dto = new ReportResponseDto();
    dto.id = report.id;
    dto.patientId = report.patientId;
    dto.year = report.period.year;
    dto.month = report.period.month;
    dto.generatedAt = report.generatedAt;
    dto.summary = report.summary;
    return dto;
  }
}
