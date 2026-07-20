import { User } from '../../domain/entitites/user.entity';

/** Input DTO: controller nhận từ request body rồi chuyển cho use case. */
export class CreateUserDto {
  name!: string;
  email!: string;
}

/** Output DTO: dữ liệu phẳng trả về client, không lộ domain entity ra ngoài. */
export class CreateUserResponseDto {
  id!: string;
  name!: string;
  email!: string;
  status!: string;
  createdAt!: Date;
  updatedAt!: Date;

  static fromDomain(user: User): CreateUserResponseDto {
    const dto = new CreateUserResponseDto();
    dto.id = user.id.value;
    dto.name = user.name.value;
    dto.email = user.email.value;
    dto.status = user.status.value;
    dto.createdAt = user.createdAt;
    dto.updatedAt = user.updatedAt;
    return dto;
  }
}
