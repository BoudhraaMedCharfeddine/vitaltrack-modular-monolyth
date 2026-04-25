import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PatientOrmEntity } from '../entities/patient-orm.entity';
import {
  IPatientRepository,
  PaginationOptions,
  PaginatedResult,
} from '../../../domain/ports/patient-repository.port';
import { Patient } from '../../../domain/entities/patient.entity';
import { SSN } from '../../../domain/value-objects/ssn.value-object';

@Injectable()
export class TypeOrmPatientRepository implements IPatientRepository {
  constructor(
    @InjectRepository(PatientOrmEntity)
    private readonly repo: Repository<PatientOrmEntity>,
  ) {}

  async save(patient: Patient): Promise<void> {
    const orm = this.toOrm(patient);
    await this.repo.save(orm);
  }

  async findById(id: string): Promise<Patient | null> {
    const orm = await this.repo.findOneBy({ id });
    return orm ? this.toDomain(orm) : null;
  }

  async findAll(options: PaginationOptions): Promise<PaginatedResult<Patient>> {
    const [rows, total] = await this.repo.findAndCount({
      skip: (options.page - 1) * options.limit,
      take: options.limit,
      order: { createdAt: 'DESC' },
    });
    return {
      data: rows.map((r) => this.toDomain(r)),
      total,
      page: options.page,
      limit: options.limit,
    };
  }

  private toOrm(patient: Patient): PatientOrmEntity {
    const orm = new PatientOrmEntity();
    orm.id = patient.id;
    orm.firstName = patient.firstName;
    orm.lastName = patient.lastName;
    orm.birthDate = patient.birthDate;
    orm.ssn = patient.ssn.value;
    orm.pathologies = patient.pathologies;
    orm.referringPractitionerId = patient.referringPractitionerId;
    orm.createdAt = patient.createdAt;
    return orm;
  }

  private toDomain(orm: PatientOrmEntity): Patient {
    return new Patient({
      id: orm.id,
      firstName: orm.firstName,
      lastName: orm.lastName,
      birthDate: orm.birthDate,
      ssn: new SSN(orm.ssn),
      pathologies: orm.pathologies,
      referringPractitionerId: orm.referringPractitionerId,
      createdAt: orm.createdAt,
    });
  }
}
