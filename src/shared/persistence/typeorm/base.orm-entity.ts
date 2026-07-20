import { CreateDateColumn, PrimaryColumn, UpdateDateColumn } from 'typeorm';

type Constructor<T = {}> = abstract new (...args: any[]) => T;

/**
 * Chỉ chứa các cột chung không phụ thuộc định dạng id.
 */
export abstract class BaseOrmEntity {
  @CreateDateColumn({ type: 'timestamptz' })
  createdAt!: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt!: Date;
}

export function WithUUidId<TBase extends Constructor>(Base:TBase){
  abstract class WithUuidIdEntity extends Base {
      @PrimaryColumn('uuid')
      id!:string
  }
  return WithUuidIdEntity;
}