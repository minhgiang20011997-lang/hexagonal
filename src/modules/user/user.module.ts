import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
import { CREATE_USER_USE_CASE } from './domain/ports/in/create-user.use-case';
import { USER_REPOSITORY } from './domain/ports/out/user.repository.port';
import { UserOrmEntity } from './infrastructure/persistence/typeorm/entities/user.orm-entity';
import { UserRepository } from './infrastructure/persistence/typeorm/entities/user.repository';
import { UserController } from './presentation/controllers/user.controller';
import { RateLimiterModule } from '../../shared/rate-limiter/rate-limiter.module';

@Module({
  imports: [TypeOrmModule.forFeature([UserOrmEntity]), RateLimiterModule],
  controllers: [UserController],
  providers: [
    {
      provide: USER_REPOSITORY,
      useClass: UserRepository,
    },
    {
      provide: CREATE_USER_USE_CASE,
      useClass: CreateUserUseCase,
    },
  ],
})
export class UserModule {}
