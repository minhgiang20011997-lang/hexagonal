import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Repository } from 'typeorm';
import { User } from '../../../../domain/entitites/user.entity';
import { UserRepositoryPort } from '../../../../domain/ports/out/user.repository.port';
import { Email } from '../../../../domain/value-objects/email.vo';
import { UserId } from '../../../../domain/value-objects/user-id.vo';
import { UserMapper } from '../mappers/user.mapper';
import { UserOrmEntity } from './user.orm-entity';

@Injectable()
export class UserRepository implements UserRepositoryPort {
  constructor(
    @InjectRepository(UserOrmEntity)
    private readonly repository: Repository<UserOrmEntity>,
  ) {}

  async findById(id: UserId): Promise<User | null> {
    const orm = await this.repository.findOne({ where: { id: id.value } });
    return orm ? UserMapper.toDomain(orm) : null;
  }

  async findByEmail(email: Email): Promise<User | null> {
    const orm = await this.repository.findOne({
      where: { email: email.value },
    });
    return orm ? UserMapper.toDomain(orm) : null;
  }

  async findAll(): Promise<User[]> {
    const orms = await this.repository.find();
    return orms.map((orm) => UserMapper.toDomain(orm));
  }

  async save(user: User): Promise<User> {
    const saved = await this.repository.save(UserMapper.toOrm(user));
    return UserMapper.toDomain(saved);
  }

  async delete(id: UserId): Promise<void> {
    await this.repository.delete({ id: id.value });
  }

  async existsByEmail(email: Email): Promise<boolean> {
    return this.repository.existsBy({ email: email.value });
  }
}
