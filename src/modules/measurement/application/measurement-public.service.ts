import { Injectable, Inject } from '@nestjs/common';
import { IMeasurementRepository, MEASUREMENT_REPOSITORY, MonthlyStats } from '../domain/ports/measurement-repository.port';

@Injectable()
export class MeasurementPublicService {
  constructor(
    @Inject(MEASUREMENT_REPOSITORY) private readonly measurementRepository: IMeasurementRepository,
  ) {}

  async getMonthlyStats(patientId: string, year: number, month: number): Promise<MonthlyStats> {
    return this.measurementRepository.getMonthlyStats(patientId, year, month);
  }
}
