import { UserAlreadyInactiveError } from '../errors/user.errors';
import { Email } from '../value-objects/email.vo';
import { UserId } from '../value-objects/user-id.vo';
import { UserName } from '../value-objects/user-name.vo';
import { UserStatus } from '../value-objects/user-status.vo';

export interface CreateUserProps {
  name: UserName;
  email: Email;
}

export interface UserProps extends CreateUserProps {
  id: UserId;
  status: UserStatus;
  createdAt: Date;
  updatedAt: Date;
}

export class User {
  private constructor(
    private readonly _id: UserId,
    private _name: UserName,
    private _email: Email,
    private _status: UserStatus,
    private readonly _createdAt: Date,
    private _updatedAt: Date,
  ) {}

  /** Tạo user mới (chưa có id — id do persistence layer sinh, hoặc truyền vào). */
  static create(props: CreateUserProps, id: UserId): User {
    const now = new Date();
    return new User(id, props.name, props.email, UserStatus.active(), now, now);
  }

  /** Khôi phục user từ dữ liệu đã lưu (không chạy lại business rules khởi tạo). */
  static reconstitute(props: UserProps): User {
    return new User(
      props.id,
      props.name,
      props.email,
      props.status,
      props.createdAt,
      props.updatedAt,
    );
  }

  rename(name: UserName): void {
    this._name = name;
    this.touch();
  }

  changeEmail(email: Email): void {
    this._email = email;
    this.touch();
  }

  activate(): void {
    this._status = UserStatus.active();
    this.touch();
  }

  deactivate(): void {
    if (!this._status.isActive()) {
      throw new UserAlreadyInactiveError(this._id.value);
    }
    this._status = UserStatus.inactive();
    this.touch();
  }

  private touch(): void {
    this._updatedAt = new Date();
  }

  get id(): UserId {
    return this._id;
  }

  get name(): UserName {
    return this._name;
  }

  get email(): Email {
    return this._email;
  }

  get status(): UserStatus {
    return this._status;
  }

  get createdAt(): Date {
    return this._createdAt;
  }

  get updatedAt(): Date {
    return this._updatedAt;
  }
}
