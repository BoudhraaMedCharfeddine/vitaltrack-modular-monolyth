import { AlertThresholdService } from './alert-threshold.service';
import { MeasurementType } from '@modules/measurement';
import { AlertType } from '../enums/alert-type.enum';

describe('AlertThresholdService', () => {
  let service: AlertThresholdService;

  beforeEach(() => {
    service = new AlertThresholdService();
  });

  describe('BLOOD_GLUCOSE thresholds', () => {
    it('returns CRITICAL_LOW for value <= 0.6', () => {
      const result = service.evaluate(MeasurementType.BLOOD_GLUCOSE, 0.5);
      expect(result?.alertType).toBe(AlertType.CRITICAL_LOW);
      expect(result?.threshold).toBe(0.6);
    });

    it('returns CRITICAL_LOW for value exactly 0.6', () => {
      const result = service.evaluate(MeasurementType.BLOOD_GLUCOSE, 0.6);
      expect(result?.alertType).toBe(AlertType.CRITICAL_LOW);
    });

    it('returns WARNING_LOW for value between 0.6 and 0.7', () => {
      const result = service.evaluate(MeasurementType.BLOOD_GLUCOSE, 0.65);
      expect(result?.alertType).toBe(AlertType.WARNING_LOW);
      expect(result?.threshold).toBe(0.7);
    });

    it('returns WARNING_HIGH for value between 1.6 and 1.8', () => {
      const result = service.evaluate(MeasurementType.BLOOD_GLUCOSE, 1.7);
      expect(result?.alertType).toBe(AlertType.WARNING_HIGH);
      expect(result?.threshold).toBe(1.6);
    });

    it('returns CRITICAL_HIGH for value >= 1.8', () => {
      const result = service.evaluate(MeasurementType.BLOOD_GLUCOSE, 2.0);
      expect(result?.alertType).toBe(AlertType.CRITICAL_HIGH);
      expect(result?.threshold).toBe(1.8);
    });

    it('returns null for normal value (1.1 g/L)', () => {
      const result = service.evaluate(MeasurementType.BLOOD_GLUCOSE, 1.1);
      expect(result).toBeNull();
    });
  });

  describe('HEART_RATE thresholds', () => {
    it('returns CRITICAL_LOW for rate <= 40', () => {
      expect(service.evaluate(MeasurementType.HEART_RATE, 35)?.alertType).toBe(
        AlertType.CRITICAL_LOW,
      );
    });

    it('returns WARNING_LOW for rate between 40 and 50', () => {
      expect(service.evaluate(MeasurementType.HEART_RATE, 45)?.alertType).toBe(
        AlertType.WARNING_LOW,
      );
    });

    it('returns CRITICAL_HIGH for rate >= 130', () => {
      expect(service.evaluate(MeasurementType.HEART_RATE, 140)?.alertType).toBe(
        AlertType.CRITICAL_HIGH,
      );
    });

    it('returns null for normal rate (72 bpm)', () => {
      expect(service.evaluate(MeasurementType.HEART_RATE, 72)).toBeNull();
    });
  });

  describe('WEIGHT (no threshold)', () => {
    it('returns null for any weight', () => {
      expect(service.evaluate(MeasurementType.WEIGHT, 150)).toBeNull();
    });
  });

  describe('OXYGEN_SATURATION thresholds', () => {
    it('returns CRITICAL_LOW for saturation <= 90%', () => {
      expect(service.evaluate(MeasurementType.OXYGEN_SATURATION, 88)?.alertType).toBe(
        AlertType.CRITICAL_LOW,
      );
    });

    it('returns WARNING_LOW for saturation between 90% and 94%', () => {
      expect(service.evaluate(MeasurementType.OXYGEN_SATURATION, 92)?.alertType).toBe(
        AlertType.WARNING_LOW,
      );
    });

    it('returns null for normal saturation (98%)', () => {
      expect(service.evaluate(MeasurementType.OXYGEN_SATURATION, 98)).toBeNull();
    });
  });

  describe('BLOOD_PRESSURE_SYSTOLIC thresholds', () => {
    it('returns WARNING_HIGH for value >= 140', () => {
      expect(service.evaluate(MeasurementType.BLOOD_PRESSURE_SYSTOLIC, 145)?.alertType).toBe(
        AlertType.WARNING_HIGH,
      );
    });

    it('returns CRITICAL_HIGH for value >= 180', () => {
      expect(service.evaluate(MeasurementType.BLOOD_PRESSURE_SYSTOLIC, 190)?.alertType).toBe(
        AlertType.CRITICAL_HIGH,
      );
    });

    it('returns null for normal pressure (120 mmHg)', () => {
      expect(service.evaluate(MeasurementType.BLOOD_PRESSURE_SYSTOLIC, 120)).toBeNull();
    });
  });
});
