import { Column, Entity } from 'typeorm';
import { BaseOrmEntity, WithUUidId } from '../../../../../../shared/persistence/typeorm/base.orm-entity';

@Entity({ name: 'users' })
export class UserOrmEntity extends WithUUidId(BaseOrmEntity) {
  @Column({
    type: 'varchar',
    length: 100,
  })
  name!: string;

  @Column({
    type: 'varchar',
    length: 255,
    unique: true,
  })
  email!: string;

  @Column({
    type: 'varchar',
    length: 30,
    default: 'ACTIVE',
  })
  status!: string;
}
