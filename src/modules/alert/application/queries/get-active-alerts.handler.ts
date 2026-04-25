import { Injectable, Inject } from '@nestjs/common';
import { GetActiveAlertsQuery } from './get-active-alerts.query';
import { IAlertRepository, ALERT_REPOSITORY } from '../../domain/ports/alert-repository.port';
import { AlertStatus } from '../../domain/enums/alert-status.enum';
import { AlertResponseDto } from '../dtos/alert-response.dto';

@Injectable()
export class GetActiveAlertsHandler {
  constructor(
    @Inject(ALERT_REPOSITORY) private readonly alertRepository: IAlertRepository,
  ) {}

  async execute(query: GetActiveAlertsQuery): Promise<AlertResponseDto[]> {
    const alerts = await this.alertRepository.findByPatientAndStatus(
      query.patientId,
      AlertStatus.PENDING,
    );
    return alerts.map(AlertResponseDto.fromDomain);
  }
}
