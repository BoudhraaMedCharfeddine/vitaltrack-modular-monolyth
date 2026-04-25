import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { GetPractitionerQuery } from './get-practitioner.query';
import {
  IPractitionerRepository,
  PRACTITIONER_REPOSITORY,
} from '../../domain/ports/practitioner-repository.port';
import { PractitionerResponseDto } from '../dtos/practitioner-response.dto';

@Injectable()
export class GetPractitionerHandler {
  constructor(
    @Inject(PRACTITIONER_REPOSITORY)
    private readonly practitionerRepository: IPractitionerRepository,
  ) {}

  async execute(query: GetPractitionerQuery): Promise<PractitionerResponseDto> {
    const practitioner = await this.practitionerRepository.findById(query.practitionerId);
    if (!practitioner) {
      throw new NotFoundException(`Practitioner ${query.practitionerId} not found`);
    }
    return PractitionerResponseDto.fromDomain(practitioner);
  }
}
