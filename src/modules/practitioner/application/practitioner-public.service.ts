import { Injectable, Inject } from '@nestjs/common';
import {
  IPractitionerRepository,
  PRACTITIONER_REPOSITORY,
} from '../domain/ports/practitioner-repository.port';

@Injectable()
export class PractitionerPublicService {
  constructor(
    @Inject(PRACTITIONER_REPOSITORY)
    private readonly practitionerRepository: IPractitionerRepository,
  ) {}

  async findById(
    practitionerId: string,
  ): Promise<{ id: string; fullName: string; specialty: string } | null> {
    const p = await this.practitionerRepository.findById(practitionerId);
    if (!p) return null;
    return { id: p.id, fullName: p.fullName, specialty: p.specialty };
  }

  async exists(practitionerId: string): Promise<boolean> {
    const p = await this.practitionerRepository.findById(practitionerId);
    return p !== null;
  }
}
