import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { EventEmitter2 } from '@nestjs/event-emitter';
import { v4 as uuidv4 } from 'uuid';
import { SubmitMeasurementCommand } from './submit-measurement.command';
import { IMeasurementRepository, MEASUREMENT_REPOSITORY } from '../../domain/ports/measurement-repository.port';
import { Measurement } from '../../domain/entities/measurement.entity';
import { VitalSign } from '../../domain/value-objects/vital-sign.value-object';
import { MeasurementRecordedEvent } from '../events/measurement-recorded.event';
import { PatientPublicService } from '@modules/patient';

@Injectable()
export class SubmitMeasurementHandler {
  constructor(
    @Inject(MEASUREMENT_REPOSITORY) private readonly measurementRepository: IMeasurementRepository,
    private readonly patientPublicService: PatientPublicService,
    private readonly eventEmitter: EventEmitter2,
  ) {}

  async execute(command: SubmitMeasurementCommand): Promise<string> {
    const patient = await this.patientPublicService.findById(command.patientId);
    if (!patient) {
      throw new NotFoundException(`Patient ${command.patientId} not found`);
    }

    const vitalSign = new VitalSign(command.value, command.type);

    const measurement = new Measurement({
      id: uuidv4(),
      patientId: command.patientId,
      type: command.type,
      vitalSign,
      recordedAt: command.recordedAt,
      source: command.source,
    });

    await this.measurementRepository.save(measurement);

    this.eventEmitter.emit(
      'measurement.recorded',
      new MeasurementRecordedEvent(
        measurement.patientId,
        measurement.id,
        measurement.type,
        measurement.vitalSign.value,
        measurement.vitalSign.unit,
        measurement.recordedAt,
      ),
    );

    return measurement.id;
  }
}
