import { DomainException } from '@shared/exceptions/domain.exception';

export class SSN {
  private readonly _value: string;

  constructor(value: string) {
    if (!/^\d{15}$/.test(value)) {
      throw new DomainException(`Invalid SSN: must be exactly 15 digits, got "${value}"`);
    }
    this._value = value;
  }

  static isValid(value: string): boolean {
    return /^\d{15}$/.test(value);
  }

  get value(): string {
    return this._value;
  }

  toString(): string {
    return this._value;
  }
}
