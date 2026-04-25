import { Entity, PrimaryColumn, Column } from 'typeorm';
import { ReportSummary } from '../../../domain/entities/report.entity';

@Entity('reports')
export class ReportOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ name: 'patient_id', type: 'uuid' })
  patientId: string;

  @Column({ name: 'year', type: 'int' })
  year: number;

  @Column({ name: 'month', type: 'int' })
  month: number;

  @Column({ name: 'generated_at', type: 'timestamptz' })
  generatedAt: Date;

  @Column({ name: 'summary', type: 'jsonb' })
  summary: ReportSummary;
}
