import { DomainException } from '@shared/exceptions/domain.exception';

export class RPPS {
  private readonly _value: string;

  constructor(value: string) {
    if (!/^\d{11}$/.test(value)) {
      throw new DomainException(`Invalid RPPS: must be exactly 11 digits, got "${value}"`);
    }
    this._value = value;
  }

  static isValid(value: string): boolean {
    return /^\d{11}$/.test(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }
}
