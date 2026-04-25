import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReportOrmEntity } from './infrastructure/persistence/entities/report-orm.entity';
import { TypeOrmReportRepository } from './infrastructure/persistence/repositories/typeorm-report.repository';
import { REPORT_REPOSITORY } from './domain/ports/report-repository.port';
import { GenerateMonthlyReportHandler } from './application/commands/generate-monthly-report.handler';
import { GetReportHandler } from './application/queries/get-report.handler';
import { ReportController } from './presentation/controllers/report.controller';
import { MeasurementModule } from '@modules/measurement';
import { AlertModule } from '@modules/alert';

@Module({
  imports: [TypeOrmModule.forFeature([ReportOrmEntity]), MeasurementModule, AlertModule],
  controllers: [ReportController],
  providers: [
    { provide: REPORT_REPOSITORY, useClass: TypeOrmReportRepository },
    GenerateMonthlyReportHandler,
    GetReportHandler,
  ],
})
export class ReportModule {}
