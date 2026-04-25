import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Between, Repository } from 'typeorm';
import { AlertOrmEntity } from '../entities/alert-orm.entity';
import {
  IAlertRepository,
  MonthlySummary,
} from '../../../domain/ports/alert-repository.port';
import { Alert } from '../../../domain/entities/alert.entity';
import { AlertStatus } from '../../../domain/enums/alert-status.enum';
import { AlertType } from '../../../domain/enums/alert-type.enum';

@Injectable()
export class TypeOrmAlertRepository implements IAlertRepository {
  constructor(
    @InjectRepository(AlertOrmEntity)
    private readonly repo: Repository<AlertOrmEntity>,
  ) {}

  async save(alert: Alert): Promise<void> {
    await this.repo.save(this.toOrm(alert));
  }

  async findById(id: string): Promise<Alert | null> {
    const orm = await this.repo.findOneBy({ id });
    return orm ? this.toDomain(orm) : null;
  }

  async findByPatientAndStatus(patientId: string, status: AlertStatus): Promise<Alert[]> {
    const rows = await this.repo.find({
      where: { patientId, status },
      order: { triggeredAt: 'DESC' },
    });
    return rows.map((r) => this.toDomain(r));
  }

  async getMonthlySummary(
    patientId: string,
    year: number,
    month: number,
  ): Promise<MonthlySummary> {
    const from = new Date(year, month - 1, 1);
    const to = new Date(year, month, 0, 23, 59, 59, 999);

    const rows = await this.repo.find({
      where: { patientId, triggeredAt: Between(from, to) },
    });

    const criticalTypes: AlertType[] = [AlertType.CRITICAL_HIGH, AlertType.CRITICAL_LOW];
    return {
      alertsCount: rows.length,
      criticalAlertsCount: rows.filter((r) => criticalTypes.includes(r.type)).length,
    };
  }

  private toOrm(alert: Alert): AlertOrmEntity {
    const orm = new AlertOrmEntity();
    orm.id = alert.id;
    orm.patientId = alert.patientId;
    orm.measurementId = alert.measurementId;
    orm.type = alert.type;
    orm.measurementType = alert.measurementType;
    orm.observedValue = alert.observedValue;
    orm.threshold = alert.threshold;
    orm.status = alert.status;
    orm.triggeredAt = alert.triggeredAt;
    orm.acknowledgedAt = alert.acknowledgedAt;
    return orm;
  }

  private toDomain(orm: AlertOrmEntity): Alert {
    return new Alert({
      id: orm.id,
      patientId: orm.patientId,
      measurementId: orm.measurementId,
      type: orm.type,
      measurementType: orm.measurementType,
      observedValue: Number(orm.observedValue),
      threshold: Number(orm.threshold),
      status: orm.status,
      triggeredAt: orm.triggeredAt,
      acknowledgedAt: orm.acknowledgedAt,
    });
  }
}
