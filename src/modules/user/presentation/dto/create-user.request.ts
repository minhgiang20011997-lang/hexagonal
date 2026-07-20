import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';
import { UserName } from '../../domain/value-objects/user-name.vo';
import { Email } from '../../domain/value-objects/email.vo';

export class CreateUserRequest {
  @IsString()
  @IsNotEmpty()
  @MaxLength(UserName.MAX_LENGTH)
  name!: string;

  @IsEmail()
  @MaxLength(Email.MAX_LENGTH)
  email!: string;
}
