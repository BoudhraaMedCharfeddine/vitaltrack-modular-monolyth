import { Alert } from '../entities/alert.entity';
import { AlertStatus } from '../enums/alert-status.enum';

export interface MonthlySummary {
  alertsCount: number;
  criticalAlertsCount: number;
}

export interface IAlertRepository {
  save(alert: Alert): Promise<void>;
  findById(id: string): Promise<Alert | null>;
  findByPatientAndStatus(patientId: string, status: AlertStatus): Promise<Alert[]>;
  getMonthlySummary(patientId: string, year: number, month: number): Promise<MonthlySummary>;
}

export const ALERT_REPOSITORY = 'ALERT_REPOSITORY';
