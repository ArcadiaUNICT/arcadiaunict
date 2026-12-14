import { app } from './app.js';
import { env } from './config/env.js';
import { pool } from './config/db.js';
const server=app.listen(env.PORT,'127.0.0.1',()=>console.log(`Arcadia API locale attiva su http://127.0.0.1:${env.PORT}`));
async function stop(){server.close(()=>{void pool.end().finally(()=>process.exit(0));});setTimeout(()=>process.exit(1),10000).unref();}
process.on('SIGTERM',stop); process.on('SIGINT',stop);
