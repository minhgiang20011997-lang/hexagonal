import { InvalidUserNameError } from '../errors/user.errors';

export class UserName {
  static readonly MAX_LENGTH = 100;

  private constructor(private readonly _value: string) {}

  static create(value: string): UserName {
    const trimmed = value?.trim();

    if (!trimmed) {
      throw new InvalidUserNameError('name must not be empty');
    }
    if (trimmed.length > UserName.MAX_LENGTH) {
      throw new InvalidUserNameError(
        `name must not exceed ${UserName.MAX_LENGTH} characters`,
      );
    }
    return new UserName(trimmed);
  }

  get value(): string {
    return this._value;
  }

  equals(other: UserName): boolean {
    return this._value === other._value;
  }
}
