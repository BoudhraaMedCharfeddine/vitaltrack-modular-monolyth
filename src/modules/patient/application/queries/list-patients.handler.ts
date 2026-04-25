import { Injectable, Inject } from '@nestjs/common';
import { ListPatientsQuery } from './list-patients.query';
import { IPatientRepository, PATIENT_REPOSITORY } from '../../domain/ports/patient-repository.port';
import { PatientResponseDto, PaginatedPatientResponseDto } from '../dtos/patient-response.dto';

@Injectable()
export class ListPatientsHandler {
  constructor(
    @Inject(PATIENT_REPOSITORY) private readonly patientRepository: IPatientRepository,
  ) {}

  async execute(query: ListPatientsQuery): Promise<PaginatedPatientResponseDto> {
    const result = await this.patientRepository.findAll({ page: query.page, limit: query.limit });
    return {
      data: result.data.map(PatientResponseDto.fromDomain),
      total: result.total,
      page: result.page,
      limit: result.limit,
    };
  }
}
