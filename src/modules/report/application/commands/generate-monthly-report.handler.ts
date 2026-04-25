import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { GenerateMonthlyReportCommand } from './generate-monthly-report.command';
import { IReportRepository, REPORT_REPOSITORY } from '../../domain/ports/report-repository.port';
import { Report } from '../../domain/entities/report.entity';
import { MonthPeriod } from '../../domain/value-objects/month-period.value-object';
import { MeasurementPublicService } from '@modules/measurement';
import { AlertPublicService } from '@modules/alert';

@Injectable()
export class GenerateMonthlyReportHandler {
  constructor(
    @Inject(REPORT_REPOSITORY) private readonly reportRepository: IReportRepository,
    private readonly measurementPublicService: MeasurementPublicService,
    private readonly alertPublicService: AlertPublicService,
  ) {}

  async execute(command: GenerateMonthlyReportCommand): Promise<string> {
    const period = new MonthPeriod(command.year, command.month);

    const [measurementStats, alertSummary] = await Promise.all([
      this.measurementPublicService.getMonthlyStats(command.patientId, command.year, command.month),
      this.alertPublicService.getMonthlySummary(command.patientId, command.year, command.month),
    ]);

    const averages: Record<string, number> = {};
    for (const [type, avg] of Object.entries(measurementStats.averages)) {
      if (avg !== undefined) averages[type] = avg;
    }

    const report = new Report({
      id: uuidv4(),
      patientId: command.patientId,
      period,
      generatedAt: new Date(),
      summary: {
        measurementsCount: measurementStats.count,
        alertsCount: alertSummary.alertsCount,
        criticalAlertsCount: alertSummary.criticalAlertsCount,
        averages,
      },
    });

    await this.reportRepository.save(report);
    return report.id;
  }
}
