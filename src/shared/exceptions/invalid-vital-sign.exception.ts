import { DomainException } from './domain.exception';

export class InvalidVitalSignException extends DomainException {
  constructor(type: string, value: number, min: number, max: number) {
    super(
      `Invalid vital sign for ${type}: value ${value} is out of range [${min}, ${max}]`,
    );
  }
}
