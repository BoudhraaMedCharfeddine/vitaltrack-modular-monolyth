import { DomainException } from '@shared/exceptions/domain.exception';

export class MonthPeriod {
  readonly year: number;
  readonly month: number;

  constructor(year: number, month: number) {
    if (!Number.isInteger(year) || year < 2000 || year > 2100) {
      throw new DomainException(`Invalid year: ${year}. Must be between 2000 and 2100.`);
    }
    if (!Number.isInteger(month) || month < 1 || month > 12) {
      throw new DomainException(`Invalid month: ${month}. Must be between 1 and 12.`);
    }
    this.year = year;
    this.month = month;
  }

  toString(): string {
    return `${this.year}-${String(this.month).padStart(2, '0')}`;
  }
}
