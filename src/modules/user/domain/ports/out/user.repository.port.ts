import { User } from '../../entitites/user.entity';
import { Email } from '../../value-objects/email.vo';
import { UserId } from '../../value-objects/user-id.vo';

export const USER_REPOSITORY = Symbol('USER_REPOSITORY');

/**
 * Outbound port: adapter phía infrastructure (TypeORM, in-memory, ...)
 * phải implement interface này.
 */
export interface UserRepositoryPort {
  findById(id: UserId): Promise<User | null>;
  findByEmail(email: Email): Promise<User | null>;
  findAll(): Promise<User[]>;
  save(user: User): Promise<User>;
  delete(id: UserId): Promise<void>;
  existsByEmail(email: Email): Promise<boolean>;
}
