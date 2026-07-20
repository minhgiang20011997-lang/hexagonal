import { Inject, Injectable } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { User } from '../../domain/entitites/user.entity';
import { UserAlreadyExistsError } from '../../domain/errors/user.errors';
import {
  CreateUserCommand,
  CreateUserUseCase as CreateUserUseCasePort,
} from '../../domain/ports/in/create-user.use-case';
import { USER_REPOSITORY } from '../../domain/ports/out/user.repository.port';
import type { UserRepositoryPort } from '../../domain/ports/out/user.repository.port';
import { Email } from '../../domain/value-objects/email.vo';
import { UserId } from '../../domain/value-objects/user-id.vo';
import { UserName } from '../../domain/value-objects/user-name.vo';

@Injectable()
export class CreateUserUseCase implements CreateUserUseCasePort {
  constructor(
    @Inject(USER_REPOSITORY)
    private readonly userRepository: UserRepositoryPort,
  ) {}

  async execute(command: CreateUserCommand): Promise<User> {
    const name = UserName.create(command.name);
    const email = Email.create(command.email);

    if (await this.userRepository.existsByEmail(email)) {
      throw new UserAlreadyExistsError(email.value);
    }

    const user = User.create({ name, email }, UserId.create(randomUUID()));

    return this.userRepository.save(user);
  }
}
