import { Patient } from '../entities/patient.entity';

export interface PaginationOptions {
  page: number;
  limit: number;
}

export interface PaginatedResult<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
}

export interface IPatientRepository {
  save(patient: Patient): Promise<void>;
  findById(id: string): Promise<Patient | null>;
  findAll(options: PaginationOptions): Promise<PaginatedResult<Patient>>;
}

export const PATIENT_REPOSITORY = 'PATIENT_REPOSITORY';
