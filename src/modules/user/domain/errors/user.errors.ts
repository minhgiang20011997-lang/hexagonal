import { DomainError } from './domain.error';

export class InvalidUserIdError extends DomainError {
  readonly code = 'USER.INVALID_ID';

  constructor(value: string) {
    super(`"${value}" is not a valid user id`);
  }
}

export class InvalidUserNameError extends DomainError {
  readonly code = 'USER.INVALID_NAME';

  constructor(reason: string) {
    super(`Invalid user name: ${reason}`);
  }
}

export class InvalidEmailError extends DomainError {
  readonly code = 'USER.INVALID_EMAIL';

  constructor(value: string) {
    super(`"${value}" is not a valid email address`);
  }
}

export class InvalidUserStatusError extends DomainError {
  readonly code = 'USER.INVALID_STATUS';

  constructor(value: string) {
    super(`"${value}" is not a valid user status`);
  }
}

export class UserAlreadyExistsError extends DomainError {
  readonly code = 'USER.ALREADY_EXISTS';

  constructor(email: string) {
    super(`User with email "${email}" already exists`);
  }
}

export class UserNotFoundError extends DomainError {
  readonly code = 'USER.NOT_FOUND';

  constructor(identifier: string) {
    super(`User "${identifier}" not found`);
  }
}

export class UserAlreadyInactiveError extends DomainError {
  readonly code = 'USER.ALREADY_INACTIVE';

  constructor(id: string) {
    super(`User "${id}" is already inactive`);
  }
}
