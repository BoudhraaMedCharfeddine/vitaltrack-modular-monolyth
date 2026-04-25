import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ReportOrmEntity } from '../entities/report-orm.entity';
import { IReportRepository } from '../../../domain/ports/report-repository.port';
import { Report } from '../../../domain/entities/report.entity';
import { MonthPeriod } from '../../../domain/value-objects/month-period.value-object';

@Injectable()
export class TypeOrmReportRepository implements IReportRepository {
  constructor(
    @InjectRepository(ReportOrmEntity)
    private readonly repo: Repository<ReportOrmEntity>,
  ) {}

  async save(report: Report): Promise<void> {
    await this.repo.save(this.toOrm(report));
  }

  async findByPatientAndPeriod(
    patientId: string,
    year: number,
    month: number,
  ): Promise<Report | null> {
    const orm = await this.repo.findOneBy({ patientId, year, month });
    return orm ? this.toDomain(orm) : null;
  }

  private toOrm(report: Report): ReportOrmEntity {
    const orm = new ReportOrmEntity();
    orm.id = report.id;
    orm.patientId = report.patientId;
    orm.year = report.period.year;
    orm.month = report.period.month;
    orm.generatedAt = report.generatedAt;
    orm.summary = report.summary;
    return orm;
  }

  private toDomain(orm: ReportOrmEntity): Report {
    return new Report({
      id: orm.id,
      patientId: orm.patientId,
      period: new MonthPeriod(orm.year, orm.month),
      generatedAt: orm.generatedAt,
      summary: orm.summary,
    });
  }
}
