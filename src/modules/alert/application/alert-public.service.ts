import { Injectable, Inject } from '@nestjs/common';
import { IAlertRepository, ALERT_REPOSITORY, MonthlySummary } from '../domain/ports/alert-repository.port';

@Injectable()
export class AlertPublicService {
  constructor(
    @Inject(ALERT_REPOSITORY) private readonly alertRepository: IAlertRepository,
  ) {}

  async getMonthlySummary(
    patientId: string,
    year: number,
    month: number,
  ): Promise<MonthlySummary> {
    return this.alertRepository.getMonthlySummary(patientId, year, month);
  }
}
