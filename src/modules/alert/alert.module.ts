import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AlertOrmEntity } from './infrastructure/persistence/entities/alert-orm.entity';
import { TypeOrmAlertRepository } from './infrastructure/persistence/repositories/typeorm-alert.repository';
import { ALERT_REPOSITORY } from './domain/ports/alert-repository.port';
import { AlertThresholdService } from './domain/services/alert-threshold.service';
import { EvaluateMeasurementHandler } from './application/commands/evaluate-measurement.handler';
import { AcknowledgeAlertHandler } from './application/commands/acknowledge-alert.handler';
import { GetActiveAlertsHandler } from './application/queries/get-active-alerts.handler';
import { AlertPublicService } from './application/alert-public.service';
import { MeasurementRecordedListener } from './application/listeners/measurement-recorded.listener';
import { AlertController } from './presentation/controllers/alert.controller';

@Module({
  imports: [TypeOrmModule.forFeature([AlertOrmEntity])],
  controllers: [AlertController],
  providers: [
    { provide: ALERT_REPOSITORY, useClass: TypeOrmAlertRepository },
    AlertThresholdService,
    EvaluateMeasurementHandler,
    AcknowledgeAlertHandler,
    GetActiveAlertsHandler,
    AlertPublicService,
    MeasurementRecordedListener,
  ],
  exports: [AlertPublicService],
})
export class AlertModule {}
