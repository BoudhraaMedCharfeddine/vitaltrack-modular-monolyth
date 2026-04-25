import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';
import { Pathology } from '../../../domain/enums/pathology.enum';

@Entity('patients')
export class PatientOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column({ name: 'birth_date', type: 'date' })
  birthDate: Date;

  @Column({ name: 'ssn', length: 15, unique: true })
  ssn: string;

  @Column({ name: 'pathologies', type: 'simple-array' })
  pathologies: Pathology[];

  @Column({ name: 'referring_practitioner_id', type: 'uuid', nullable: true })
  referringPractitionerId: string | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
