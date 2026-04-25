import { Injectable, Inject } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { v4 as uuidv4 } from 'uuid';
import { EvaluateMeasurementCommand } from './evaluate-measurement.command';
import { IAlertRepository, ALERT_REPOSITORY } from '../../domain/ports/alert-repository.port';
import { Alert } from '../../domain/entities/alert.entity';
import { AlertStatus } from '../../domain/enums/alert-status.enum';
import { AlertThresholdService } from '../../domain/services/alert-threshold.service';
import { AlertTriggeredEvent } from '../events/alert-triggered.event';

@Injectable()
export class EvaluateMeasurementHandler {
  constructor(
    @Inject(ALERT_REPOSITORY) private readonly alertRepository: IAlertRepository,
    private readonly thresholdService: AlertThresholdService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(command: EvaluateMeasurementCommand): Promise<void> {
    const result = this.thresholdService.evaluate(command.type, command.value);
    if (!result) return;

    const alert = new Alert({
      id: uuidv4(),
      patientId: command.patientId,
      measurementId: command.measurementId,
      type: result.alertType,
      measurementType: command.type,
      observedValue: command.value,
      threshold: result.threshold,
      status: AlertStatus.PENDING,
      triggeredAt: command.recordedAt,
      acknowledgedAt: null,
    });

    await this.alertRepository.save(alert);

    this.eventEmitter.emit(
      'alert.triggered',
      new AlertTriggeredEvent(
        alert.id,
        alert.patientId,
        alert.measurementId,
        alert.type,
        alert.measurementType,
        alert.observedValue,
        alert.threshold,
        alert.triggeredAt,
      ),
    );
  }
}
