import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { AcknowledgeAlertCommand } from './acknowledge-alert.command';
import { IAlertRepository, ALERT_REPOSITORY } from '../../domain/ports/alert-repository.port';

@Injectable()
export class AcknowledgeAlertHandler {
  constructor(
    @Inject(ALERT_REPOSITORY) private readonly alertRepository: IAlertRepository,
  ) {}

  async execute(command: AcknowledgeAlertCommand): Promise<void> {
    const alert = await this.alertRepository.findById(command.alertId);
    if (!alert) {
      throw new NotFoundException(`Alert ${command.alertId} not found`);
    }
    alert.acknowledge();
    await this.alertRepository.save(alert);
  }
}
