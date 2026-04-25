import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PractitionerOrmEntity } from '../entities/practitioner-orm.entity';
import { IPractitionerRepository } from '../../../domain/ports/practitioner-repository.port';
import { Practitioner } from '../../../domain/entities/practitioner.entity';
import { RPPS } from '../../../domain/value-objects/rpps.value-object';

@Injectable()
export class TypeOrmPractitionerRepository implements IPractitionerRepository {
  constructor(
    @InjectRepository(PractitionerOrmEntity)
    private readonly repo: Repository<PractitionerOrmEntity>,
  ) {}

  async save(practitioner: Practitioner): Promise<void> {
    const orm = this.toOrm(practitioner);
    await this.repo.save(orm);
  }

  async findById(id: string): Promise<Practitioner | null> {
    const orm = await this.repo.findOneBy({ id });
    return orm ? this.toDomain(orm) : null;
  }

  private toOrm(p: Practitioner): PractitionerOrmEntity {
    const orm = new PractitionerOrmEntity();
    orm.id = p.id;
    orm.firstName = p.firstName;
    orm.lastName = p.lastName;
    orm.rppsNumber = p.rppsNumber.value;
    orm.specialty = p.specialty;
    orm.createdAt = p.createdAt;
    return orm;
  }

  private toDomain(orm: PractitionerOrmEntity): Practitioner {
    return new Practitioner({
      id: orm.id,
      firstName: orm.firstName,
      lastName: orm.lastName,
      rppsNumber: new RPPS(orm.rppsNumber),
      specialty: orm.specialty,
      createdAt: orm.createdAt,
    });
  }
}
