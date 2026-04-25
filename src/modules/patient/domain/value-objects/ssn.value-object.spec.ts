import { SSN } from './ssn.value-object';

describe('SSN Value Object', () => {
  it('accepts a valid 15-digit SSN', () => {
    const ssn = new SSN('123456789012345');
    expect(ssn.value).toBe('123456789012345');
  });

  it('throws when SSN has fewer than 15 digits', () => {
    expect(() => new SSN('12345')).toThrow();
  });

  it('throws when SSN has more than 15 digits', () => {
    expect(() => new SSN('1234567890123456')).toThrow();
  });

  it('throws when SSN contains non-digit characters', () => {
    expect(() => new SSN('12345678901234A')).toThrow();
  });

  it('static isValid returns true for valid SSN', () => {
    expect(SSN.isValid('123456789012345')).toBe(true);
  });

  it('static isValid returns false for invalid SSN', () => {
    expect(SSN.isValid('1234')).toBe(false);
  });
});
