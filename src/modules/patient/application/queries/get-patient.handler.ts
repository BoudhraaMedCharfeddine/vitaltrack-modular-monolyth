import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { GetPatientQuery } from './get-patient.query';
import { IPatientRepository, PATIENT_REPOSITORY } from '../../domain/ports/patient-repository.port';
import { PatientResponseDto } from '../dtos/patient-response.dto';

@Injectable()
export class GetPatientHandler {
  constructor(
    @Inject(PATIENT_REPOSITORY) private readonly patientRepository: IPatientRepository,
  ) {}

  async execute(query: GetPatientQuery): Promise<PatientResponseDto> {
    const patient = await this.patientRepository.findById(query.patientId);
    if (!patient) {
      throw new NotFoundException(`Patient ${query.patientId} not found`);
    }
    return PatientResponseDto.fromDomain(patient);
  }
}
