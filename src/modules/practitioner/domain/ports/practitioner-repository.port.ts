import { Practitioner } from '../entities/practitioner.entity';

export interface IPractitionerRepository {
  save(practitioner: Practitioner): Promise<void>;
  findById(id: string): Promise<Practitioner | null>;
}

export const PRACTITIONER_REPOSITORY = 'PRACTITIONER_REPOSITORY';
