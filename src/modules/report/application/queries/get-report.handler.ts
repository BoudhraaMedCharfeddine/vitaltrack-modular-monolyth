import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { GetReportQuery } from './get-report.query';
import { IReportRepository, REPORT_REPOSITORY } from '../../domain/ports/report-repository.port';
import { ReportResponseDto } from '../dtos/report-response.dto';

@Injectable()
export class GetReportHandler {
  constructor(
    @Inject(REPORT_REPOSITORY) private readonly reportRepository: IReportRepository,
  ) {}

  async execute(query: GetReportQuery): Promise<ReportResponseDto> {
    const report = await this.reportRepository.findByPatientAndPeriod(
      query.patientId,
      query.year,
      query.month,
    );
    if (!report) {
      throw new NotFoundException(
        `Report not found for patient ${query.patientId} — ${query.year}/${query.month}`,
      );
    }
    return ReportResponseDto.fromDomain(report);
  }
}
