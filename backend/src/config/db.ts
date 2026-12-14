import pg from 'pg';
import { env } from './env.js';
export const pool=new pg.Pool({connectionString:env.DATABASE_URL,max:10,idleTimeoutMillis:30000,connectionTimeoutMillis:5000,ssl:env.NODE_ENV==='production'?{rejectUnauthorized:true}:undefined});
pool.on('error',e=>console.error('PostgreSQL pool error:',e.message));
