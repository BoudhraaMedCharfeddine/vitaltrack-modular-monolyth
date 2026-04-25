import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PatientOrmEntity } from './infrastructure/persistence/entities/patient-orm.entity';
import { TypeOrmPatientRepository } from './infrastructure/persistence/repositories/typeorm-patient.repository';
import { PATIENT_REPOSITORY } from './domain/ports/patient-repository.port';
import { RegisterPatientHandler } from './application/commands/register-patient.handler';
import { GetPatientHandler } from './application/queries/get-patient.handler';
import { ListPatientsHandler } from './application/queries/list-patients.handler';
import { PatientPublicService } from './application/patient-public.service';
import { PatientController } from './presentation/controllers/patient.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PatientOrmEntity])],
  controllers: [PatientController],
  providers: [
    { provide: PATIENT_REPOSITORY, useClass: TypeOrmPatientRepository },
    RegisterPatientHandler,
    GetPatientHandler,
    ListPatientsHandler,
    PatientPublicService,
  ],
  exports: [PatientPublicService],
})
export class PatientModule {}
