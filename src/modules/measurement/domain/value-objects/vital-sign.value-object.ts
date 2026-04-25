import { InvalidVitalSignException } from '@shared/exceptions/invalid-vital-sign.exception';
import { MeasurementType } from '../enums/measurement-type.enum';

interface RangeConfig {
  min: number;
  max: number;
  unit: string;
}

const VALID_RANGES: Record<MeasurementType, RangeConfig> = {
  [MeasurementType.BLOOD_GLUCOSE]: { min: 0.5, max: 5.0, unit: 'g/L' },
  [MeasurementType.BLOOD_PRESSURE_SYSTOLIC]: { min: 60, max: 250, unit: 'mmHg' },
  [MeasurementType.BLOOD_PRESSURE_DIASTOLIC]: { min: 40, max: 150, unit: 'mmHg' },
  [MeasurementType.HEART_RATE]: { min: 30, max: 250, unit: 'bpm' },
  [MeasurementType.WEIGHT]: { min: 20, max: 300, unit: 'kg' },
  [MeasurementType.OXYGEN_SATURATION]: { min: 50, max: 100, unit: '%' },
};

export class VitalSign {
  readonly value: number;
  readonly unit: string;

  constructor(value: number, type: MeasurementType) {
    const range = VALID_RANGES[type];
    if (value < range.min || value > range.max) {
      throw new InvalidVitalSignException(type, value, range.min, range.max);
    }
    this.value = value;
    this.unit = range.unit;
  }

  static unitFor(type: MeasurementType): string {
    return VALID_RANGES[type].unit;
  }
}
