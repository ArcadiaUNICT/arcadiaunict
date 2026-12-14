import 'dotenv/config';
import { z } from 'zod';
export const env = z.object({
  NODE_ENV: z.enum(['development','test','production']).default('development'),
  PORT: z.coerce.number().int().positive().default(4000),
  DATABASE_PATH: z.string().default('./data/arcadia.sqlite'),
  SESSION_SECRET: z.string().min(32),
  SESSION_COOKIE_NAME: z.string().default('arcadia.sid'),
  COOKIE_SECURE: z.enum(['true','false']).default('false'),
  APP_ORIGIN: z.string().url().default('http://localhost:5173'),
  BACKUP_DIR: z.string().default('./backups')
}).parse(process.env);
