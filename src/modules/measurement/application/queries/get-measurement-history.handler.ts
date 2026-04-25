import { Injectable, Inject } from '@nestjs/common';
import { GetMeasurementHistoryQuery } from './get-measurement-history.query';
import { IMeasurementRepository, MEASUREMENT_REPOSITORY } from '../../domain/ports/measurement-repository.port';
import { MeasurementResponseDto } from '../dtos/measurement-response.dto';

@Injectable()
export class GetMeasurementHistoryHandler {
  constructor(
    @Inject(MEASUREMENT_REPOSITORY) private readonly measurementRepository: IMeasurementRepository,
  ) {}

  async execute(query: GetMeasurementHistoryQuery): Promise<MeasurementResponseDto[]> {
    const measurements = await this.measurementRepository.findByPatient({
      patientId: query.patientId,
      type: query.type,
      from: query.from,
      to: query.to,
    });
    return measurements.map(MeasurementResponseDto.fromDomain);
  }
}
