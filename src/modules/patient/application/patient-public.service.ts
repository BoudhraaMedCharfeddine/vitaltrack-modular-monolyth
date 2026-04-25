import { Injectable, Inject } from '@nestjs/common';
import { IPatientRepository, PATIENT_REPOSITORY } from '../domain/ports/patient-repository.port';

@Injectable()
export class PatientPublicService {
  constructor(
    @Inject(PATIENT_REPOSITORY) private readonly patientRepository: IPatientRepository,
  ) {}

  async findById(
    patientId: string,
  ): Promise<{ id: string; fullName: string; pathologies: string[] } | null> {
    const patient = await this.patientRepository.findById(patientId);
    if (!patient) return null;
    return {
      id: patient.id,
      fullName: patient.fullName,
      pathologies: patient.pathologies,
    };
  }
}
