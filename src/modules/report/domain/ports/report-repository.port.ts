import { Report } from '../entities/report.entity';

export interface IReportRepository {
  save(report: Report): Promise<void>;
  findByPatientAndPeriod(patientId: string, year: number, month: number): Promise<Report | null>;
}

export const REPORT_REPOSITORY = 'REPORT_REPOSITORY';
