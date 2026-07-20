import { InvalidUserStatusError } from '../errors/user.errors';

export enum UserStatusEnum {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
}

export class UserStatus {
  private constructor(private readonly _value: UserStatusEnum) {}

  static active(): UserStatus {
    return new UserStatus(UserStatusEnum.ACTIVE);
  }

  static inactive(): UserStatus {
    return new UserStatus(UserStatusEnum.INACTIVE);
  }

  static create(value: string): UserStatus {
    if (!Object.values(UserStatusEnum).includes(value as UserStatusEnum)) {
      throw new InvalidUserStatusError(value);
    }
    return new UserStatus(value as UserStatusEnum);
  }

  get value(): UserStatusEnum {
    return this._value;
  }

  isActive(): boolean {
    return this._value === UserStatusEnum.ACTIVE;
  }

  equals(other: UserStatus): boolean {
    return this._value === other._value;
  }
}
