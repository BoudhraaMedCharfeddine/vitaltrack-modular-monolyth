import { Measurement } from '../entities/measurement.entity';
import { MeasurementType } from '../enums/measurement-type.enum';

export interface MeasurementFilter {
  patientId: string;
  type?: MeasurementType;
  from?: Date;
  to?: Date;
}

export interface MonthlyStats {
  count: number;
  averages: Partial<Record<MeasurementType, number>>;
}

export interface IMeasurementRepository {
  save(measurement: Measurement): Promise<void>;
  findByPatient(filter: MeasurementFilter): Promise<Measurement[]>;
  getMonthlyStats(patientId: string, year: number, month: number): Promise<MonthlyStats>;
}

export const MEASUREMENT_REPOSITORY = 'MEASUREMENT_REPOSITORY';
