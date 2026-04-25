import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Between, FindOptionsWhere } from 'typeorm';
import { MeasurementOrmEntity } from '../entities/measurement-orm.entity';
import {
  IMeasurementRepository,
  MeasurementFilter,
  MonthlyStats,
} from '../../../domain/ports/measurement-repository.port';
import { Measurement } from '../../../domain/entities/measurement.entity';
import { VitalSign } from '../../../domain/value-objects/vital-sign.value-object';
import { MeasurementType } from '../../../domain/enums/measurement-type.enum';

@Injectable()
export class TypeOrmMeasurementRepository implements IMeasurementRepository {
  constructor(
    @InjectRepository(MeasurementOrmEntity)
    private readonly repo: Repository<MeasurementOrmEntity>,
  ) {}

  async save(measurement: Measurement): Promise<void> {
    await this.repo.save(this.toOrm(measurement));
  }

  async findByPatient(filter: MeasurementFilter): Promise<Measurement[]> {
    const where: FindOptionsWhere<MeasurementOrmEntity> = { patientId: filter.patientId };
    if (filter.type) where.type = filter.type;
    if (filter.from && filter.to) where.recordedAt = Between(filter.from, filter.to);

    const rows = await this.repo.find({ where, order: { recordedAt: 'DESC' } });
    return rows.map((r) => this.toDomain(r));
  }

  async getMonthlyStats(patientId: string, year: number, month: number): Promise<MonthlyStats> {
    const from = new Date(year, month - 1, 1);
    const to = new Date(year, month, 0, 23, 59, 59, 999);

    const rows = await this.repo.find({
      where: { patientId, recordedAt: Between(from, to) },
    });

    const count = rows.length;
    const sums: Partial<Record<MeasurementType, { sum: number; count: number }>> = {};

    for (const row of rows) {
      const type = row.type;
      if (!sums[type]) sums[type] = { sum: 0, count: 0 };
      sums[type]!.sum += Number(row.value);
      sums[type]!.count += 1;
    }

    const averages: Partial<Record<MeasurementType, number>> = {};
    for (const [type, stat] of Object.entries(sums)) {
      averages[type as MeasurementType] = Math.round((stat.sum / stat.count) * 100) / 100;
    }

    return { count, averages };
  }

  private toOrm(m: Measurement): MeasurementOrmEntity {
    const orm = new MeasurementOrmEntity();
    orm.id = m.id;
    orm.patientId = m.patientId;
    orm.type = m.type;
    orm.value = m.vitalSign.value;
    orm.unit = m.vitalSign.unit;
    orm.source = m.source;
    orm.recordedAt = m.recordedAt;
    return orm;
  }

  private toDomain(orm: MeasurementOrmEntity): Measurement {
    const vitalSign = new VitalSign(Number(orm.value), orm.type);
    return new Measurement({
      id: orm.id,
      patientId: orm.patientId,
      type: orm.type,
      vitalSign,
      recordedAt: orm.recordedAt,
      source: orm.source,
    });
  }
}
