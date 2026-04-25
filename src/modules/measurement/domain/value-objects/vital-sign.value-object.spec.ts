import { VitalSign } from './vital-sign.value-object';
import { MeasurementType } from '../enums/measurement-type.enum';
import { InvalidVitalSignException } from '@shared/exceptions/invalid-vital-sign.exception';

describe('VitalSign Value Object', () => {
  describe('BLOOD_GLUCOSE', () => {
    it('accepts value within range', () => {
      const vs = new VitalSign(1.2, MeasurementType.BLOOD_GLUCOSE);
      expect(vs.value).toBe(1.2);
      expect(vs.unit).toBe('g/L');
    });

    it('accepts boundary value min (0.5)', () => {
      expect(() => new VitalSign(0.5, MeasurementType.BLOOD_GLUCOSE)).not.toThrow();
    });

    it('accepts boundary value max (5.0)', () => {
      expect(() => new VitalSign(5.0, MeasurementType.BLOOD_GLUCOSE)).not.toThrow();
    });

    it('throws for value below 0.5', () => {
      expect(() => new VitalSign(0.4, MeasurementType.BLOOD_GLUCOSE)).toThrow(
        InvalidVitalSignException,
      );
    });

    it('throws for value above 5.0', () => {
      expect(() => new VitalSign(5.1, MeasurementType.BLOOD_GLUCOSE)).toThrow(
        InvalidVitalSignException,
      );
    });
  });

  describe('HEART_RATE', () => {
    it('accepts valid heart rate', () => {
      const vs = new VitalSign(72, MeasurementType.HEART_RATE);
      expect(vs.unit).toBe('bpm');
    });

    it('throws below 30', () => {
      expect(() => new VitalSign(29, MeasurementType.HEART_RATE)).toThrow(
        InvalidVitalSignException,
      );
    });

    it('throws above 250', () => {
      expect(() => new VitalSign(251, MeasurementType.HEART_RATE)).toThrow(
        InvalidVitalSignException,
      );
    });
  });

  describe('OXYGEN_SATURATION', () => {
    it('accepts 99%', () => {
      const vs = new VitalSign(99, MeasurementType.OXYGEN_SATURATION);
      expect(vs.unit).toBe('%');
    });
  });
});
