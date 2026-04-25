import { MonthPeriod } from '../value-objects/month-period.value-object';

export interface ReportSummary {
  measurementsCount: number;
  alertsCount: number;
  criticalAlertsCount: number;
  averages: Record<string, number>;
}

export class Report {
  readonly id: string;
  readonly patientId: string;
  readonly period: MonthPeriod;
  readonly generatedAt: Date;
  readonly summary: ReportSummary;

  constructor(props: {
    id: string;
    patientId: string;
    period: MonthPeriod;
    generatedAt: Date;
    summary: ReportSummary;
  }) {
    this.id = props.id;
    this.patientId = props.patientId;
    this.period = props.period;
    this.generatedAt = props.generatedAt;
    this.summary = props.summary;
  }
}
