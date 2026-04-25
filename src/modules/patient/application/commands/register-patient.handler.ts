import { Injectable, Inject } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { v4 as uuidv4 } from 'uuid';
import { RegisterPatientCommand } from './register-patient.command';
import { IPatientRepository, PATIENT_REPOSITORY } from '../../domain/ports/patient-repository.port';
import { Patient } from '../../domain/entities/patient.entity';
import { SSN } from '../../domain/value-objects/ssn.value-object';
import { PatientRegisteredEvent } from '../events/patient-registered.event';

@Injectable()
export class RegisterPatientHandler {
  constructor(
    @Inject(PATIENT_REPOSITORY) private readonly patientRepository: IPatientRepository,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(command: RegisterPatientCommand): Promise<string> {
    const patient = new Patient({
      id: uuidv4(),
      firstName: command.firstName,
      lastName: command.lastName,
      birthDate: command.birthDate,
      ssn: new SSN(command.socialSecurityNumber),
      pathologies: command.pathologies,
      referringPractitionerId: command.referringPractitionerId,
      createdAt: new Date(),
    });

    await this.patientRepository.save(patient);

    this.eventEmitter.emit(
      'patient.registered',
      new PatientRegisteredEvent(patient.id, patient.fullName, patient.pathologies),
    );

    return patient.id;
  }
}
