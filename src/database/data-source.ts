import { config as dotenvConfig } from 'dotenv';
import { DataSource } from 'typeorm';
import { databaseConfig } from '../config/database.config';
import { SnakeNamingStrategy } from 'typeorm-naming-strategies';
dotenvConfig({ path: '.env' });

const db = databaseConfig();

/** DataSource cho TypeORM CLI (generate/run/revert migration). */
export const AppDataSource = new DataSource({
  type: 'postgres',
  host: db.host,
  port: db.port,
  username: db.username,
  password: db.password,
  database: db.database,

  // Quét ORM entity của mọi module — tất cả dùng chung một database
  entities: [__dirname + '/../**/*.orm-entity{.ts,.js}'],

  // Migration dùng chung, nằm ở <root>/migrations
  migrations: [__dirname + '/../../migrations/*{.ts,.js}'],
  migrationsTableName: 'migrations',
namingStrategy: new SnakeNamingStrategy(),
  synchronize: false,
  logging: db.logging,
});
