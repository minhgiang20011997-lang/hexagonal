import { User } from '../../../../domain/entitites/user.entity';
import { Email } from '../../../../domain/value-objects/email.vo';
import { UserId } from '../../../../domain/value-objects/user-id.vo';
import { UserName } from '../../../../domain/value-objects/user-name.vo';
import { UserStatus } from '../../../../domain/value-objects/user-status.vo';
import { UserOrmEntity } from '../entities/user.orm-entity';

/**
 * Map hai chiều giữa domain entity (User) và persistence model (UserOrmEntity).
 * Stateless nên dùng static method, không cần đăng ký provider.
 */
export class UserMapper {
  static toDomain(orm: UserOrmEntity): User {
    return User.reconstitute({
      id: UserId.create(orm.id),
      name: UserName.create(orm.name),
      email: Email.create(orm.email),
      status: UserStatus.create(orm.status),
      createdAt: orm.createdAt,
      updatedAt: orm.updatedAt,
    });
  }

  static toOrm(user: User): UserOrmEntity {
    const orm = new UserOrmEntity();
    orm.id = user.id.value;
    orm.name = user.name.value;
    orm.email = user.email.value;
    orm.status = user.status.value;
    orm.createdAt = user.createdAt;
    orm.updatedAt = user.updatedAt;
    return orm;
  }
}
