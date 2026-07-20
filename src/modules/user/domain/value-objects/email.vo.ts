import { InvalidEmailError } from '../errors/user.errors';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export class Email {
  static readonly MAX_LENGTH = 255;

  private constructor(private readonly _value: string) {}

  static create(value: string): Email {
    const normalized = value?.trim().toLowerCase();

    if (
      !normalized ||
      normalized.length > Email.MAX_LENGTH ||
      !EMAIL_REGEX.test(normalized)
    ) {
      throw new InvalidEmailError(value);
    }
    return new Email(normalized);
  }

  get value(): string {
    return this._value;
  }

  equals(other: Email): boolean {
    return this._value === other._value;
  }
}
