import { Entity, PrimaryColumn, Column, CreateDateColumn } from 'typeorm';
import { MedicalSpecialty } from '../../../domain/enums/medical-specialty.enum';

@Entity('practitioners')
export class PractitionerOrmEntity {
  @PrimaryColumn('uuid')
  id: string;

  @Column({ name: 'first_name' })
  firstName: string;

  @Column({ name: 'last_name' })
  lastName: string;

  @Column({ name: 'rpps_number', length: 11, unique: true })
  rppsNumber: string;

  @Column({ name: 'specialty', type: 'varchar' })
  specialty: MedicalSpecialty;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
