import { Injectable } from '@nestjs/common';
import { OnEvent } from '@nestjs/event-emitter';
import { MeasurementRecordedEvent } from '@modules/measurement';
import { EvaluateMeasurementHandler } from '../commands/evaluate-measurement.handler';
import { EvaluateMeasurementCommand } from '../commands/evaluate-measurement.command';

@Injectable()
export class MeasurementRecordedListener {
  constructor(private readonly evaluateHandler: EvaluateMeasurementHandler) {}

  @OnEvent('measurement.recorded')
  async handleMeasurementRecorded(event: MeasurementRecordedEvent): Promise<void> {
    await this.evaluateHandler.execute(
      new EvaluateMeasurementCommand(
        event.patientId,
        event.measurementId,
        event.type,
        event.value,
        event.unit,
        event.recordedAt,
      ),
    );
  }
}
