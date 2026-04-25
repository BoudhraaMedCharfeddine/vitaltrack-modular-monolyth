import { Injectable } from '@nestjs/common';
import { MeasurementType } from '@modules/measurement';
import { AlertType } from '../enums/alert-type.enum';

interface ThresholdConfig {
  warningLow?: number;
  criticalLow?: number;
  warningHigh?: number;
  criticalHigh?: number;
}

const THRESHOLDS: Partial<Record<MeasurementType, ThresholdConfig>> = {
  [MeasurementType.BLOOD_GLUCOSE]: {
    warningLow: 0.7,
    criticalLow: 0.6,
    warningHigh: 1.6,
    criticalHigh: 1.8,
  },
  [MeasurementType.BLOOD_PRESSURE_SYSTOLIC]: {
    warningHigh: 140,
    criticalHigh: 180,
  },
  [MeasurementType.HEART_RATE]: {
    warningLow: 50,
    criticalLow: 40,
    warningHigh: 100,
    criticalHigh: 130,
  },
  [MeasurementType.OXYGEN_SATURATION]: {
    warningLow: 94,
    criticalLow: 90,
  },
};

@Injectable()
export class AlertThresholdService {
  evaluate(
    type: MeasurementType,
    value: number,
  ): { alertType: AlertType; threshold: number } | null {
    const config = THRESHOLDS[type];
    if (!config) return null;

    if (config.criticalLow !== undefined && value <= config.criticalLow) {
      return { alertType: AlertType.CRITICAL_LOW, threshold: config.criticalLow };
    }
    if (config.warningLow !== undefined && value <= config.warningLow) {
      return { alertType: AlertType.WARNING_LOW, threshold: config.warningLow };
    }
    if (config.criticalHigh !== undefined && value >= config.criticalHigh) {
      return { alertType: AlertType.CRITICAL_HIGH, threshold: config.criticalHigh };
    }
    if (config.warningHigh !== undefined && value >= config.warningHigh) {
      return { alertType: AlertType.WARNING_HIGH, threshold: config.warningHigh };
    }
    return null;
  }
}
