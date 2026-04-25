import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MeasurementOrmEntity } from './infrastructure/persistence/entities/measurement-orm.entity';
import { TypeOrmMeasurementRepository } from './infrastructure/persistence/repositories/typeorm-measurement.repository';
import { MEASUREMENT_REPOSITORY } from './domain/ports/measurement-repository.port';
import { SubmitMeasurementHandler } from './application/commands/submit-measurement.handler';
import { GetMeasurementHistoryHandler } from './application/queries/get-measurement-history.handler';
import { MeasurementPublicService } from './application/measurement-public.service';
import { MeasurementController } from './presentation/controllers/measurement.controller';
import { PatientModule } from '@modules/patient';

@Module({
  imports: [TypeOrmModule.forFeature([MeasurementOrmEntity]), PatientModule],
  controllers: [MeasurementController],
  providers: [
    { provide: MEASUREMENT_REPOSITORY, useClass: TypeOrmMeasurementRepository },
    SubmitMeasurementHandler,
    GetMeasurementHistoryHandler,
    MeasurementPublicService,
  ],
  exports: [MeasurementPublicService],
})
export class MeasurementModule {}
