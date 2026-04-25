import { Injectable, Inject } from '@nestjs/common';
import { v4 as uuidv4 } from 'uuid';
import { RegisterPractitionerCommand } from './register-practitioner.command';
import {
  IPractitionerRepository,
  PRACTITIONER_REPOSITORY,
} from '../../domain/ports/practitioner-repository.port';
import { Practitioner } from '../../domain/entities/practitioner.entity';
import { RPPS } from '../../domain/value-objects/rpps.value-object';

@Injectable()
export class RegisterPractitionerHandler {
  constructor(
    @Inject(PRACTITIONER_REPOSITORY)
    private readonly practitionerRepository: IPractitionerRepository,
  ) {}

  async execute(command: RegisterPractitionerCommand): Promise<string> {
    const practitioner = new Practitioner({
      id: uuidv4(),
      firstName: command.firstName,
      lastName: command.lastName,
      rppsNumber: new RPPS(command.rppsNumber),
      specialty: command.specialty,
      createdAt: new Date(),
    });

    await this.practitionerRepository.save(practitioner);
    return practitioner.id;
  }
}
