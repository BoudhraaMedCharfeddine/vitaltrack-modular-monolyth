import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PractitionerOrmEntity } from './infrastructure/persistence/entities/practitioner-orm.entity';
import { TypeOrmPractitionerRepository } from './infrastructure/persistence/repositories/typeorm-practitioner.repository';
import { PRACTITIONER_REPOSITORY } from './domain/ports/practitioner-repository.port';
import { RegisterPractitionerHandler } from './application/commands/register-practitioner.handler';
import { GetPractitionerHandler } from './application/queries/get-practitioner.handler';
import { PractitionerPublicService } from './application/practitioner-public.service';
import { PractitionerController } from './presentation/controllers/practitioner.controller';

@Module({
  imports: [TypeOrmModule.forFeature([PractitionerOrmEntity])],
  controllers: [PractitionerController],
  providers: [
    { provide: PRACTITIONER_REPOSITORY, useClass: TypeOrmPractitionerRepository },
    RegisterPractitionerHandler,
    GetPractitionerHandler,
    PractitionerPublicService,
  ],
  exports: [PractitionerPublicService],
})
export class PractitionerModule {}
