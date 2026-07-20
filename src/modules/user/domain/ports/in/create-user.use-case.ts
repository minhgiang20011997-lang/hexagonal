import { User } from '../../entitites/user.entity';

export const CREATE_USER_USE_CASE = Symbol('CREATE_USER_USE_CASE');

/**
 * Dữ liệu đầu vào của use case — nhận kiểu thô (string) từ adapter,
 * việc validate/chuyển thành value object là trách nhiệm của core.
 */
export interface CreateUserCommand {
  name: string;
  email: string;
}

/**
 * Inbound port: driving adapter (REST controller, CLI, ...) gọi vào đây;
 * application service phía trong implement interface này.
 */
export interface CreateUserUseCase {
  execute(command: CreateUserCommand): Promise<User>;
}
