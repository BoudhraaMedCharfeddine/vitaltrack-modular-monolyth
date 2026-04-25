import { Entity, PrimaryColumn, Column } from 'typeorm';
import { AlertType } from '../../../domain/enums/alert-type.enum';
import { AlertStatus } from '../../../domain/enums/alert-status.enum';
import { MeasurementType } from '@modules/measurement';

@Entity('alerts')
export class AlertOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ name: 'patient_id', type: 'uuid' })
  patientId: string;

  @Column({ name: 'measurement_id', type: 'uuid' })
  measurementId: string;

  @Column({ name: 'type', type: 'varchar' })
  type: AlertType;

  @Column({ name: 'measurement_type', type: 'varchar' })
  measurementType: MeasurementType;

  @Column({ name: 'observed_value', type: 'decimal', precision: 10, scale: 4 })
  observedValue: number;

  @Column({ name: 'threshold', type: 'decimal', precision: 10, scale: 4 })
  threshold: number;

  @Column({ name: 'status', type: 'varchar' })
  status: AlertStatus;

  @Column({ name: 'triggered_at', type: 'timestamptz' })
  triggeredAt: Date;

  @Column({ name: 'acknowledged_at', type: 'timestamptz', nullable: true })
  acknowledgedAt: Date | null;
}
