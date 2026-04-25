import { Entity, PrimaryColumn, Column } from 'typeorm';
import { MeasurementType } from '../../../domain/enums/measurement-type.enum';
import { MeasurementSource } from '../../../domain/enums/measurement-source.enum';

@Entity('measurements')
export class MeasurementOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ name: 'patient_id', type: 'uuid' })
  patientId: string;

  @Column({ name: 'type', type: 'varchar' })
  type: MeasurementType;

  @Column({ name: 'value', type: 'decimal', precision: 10, scale: 4 })
  value: number;

  @Column({ name: 'unit', type: 'varchar', length: 20 })
  unit: string;

  @Column({ name: 'source', type: 'varchar' })
  source: MeasurementSource;

  @Column({ name: 'recorded_at', type: 'timestamptz' })
  recordedAt: Date;
}
