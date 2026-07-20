import { registerAs } from '@nestjs/config';

/**
 * Config database dùng chung cho toàn app (một database duy nhất).
 * Là single source of truth cho cả runtime (DatabaseModule)
 * lẫn TypeORM CLI (data-source.ts).
 */
export const databaseConfig = registerAs('database', () => ({
  host: process.env.DB_HOST as string,
  port: Number(process.env.DB_PORT ?? 5432),
  username: process.env.DB_USERNAME as string,
  password: process.env.DB_PASSWORD as string,
  database: process.env.DB_NAME as string,
  logging: process.env.NODE_ENV !== 'production',
}));
