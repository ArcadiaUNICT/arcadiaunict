import { mkdir, readdir, copyFile, stat, unlink } from 'node:fs/promises';
import { resolve, basename } from 'node:path';
import { env } from '../config/env.js';
import { pool } from '../config/db.js';
const source=resolve(env.DATABASE_PATH); const dir=resolve(env.BACKUP_DIR);
try {
  await mkdir(dir,{recursive:true});
  await pool.raw.pragma('wal_checkpoint(FULL)');
  const stamp=new Date().toISOString().replace(/[:.]/g,'-');
  const target=resolve(dir,`arcadia-${stamp}.sqlite`);
  await pool.raw.backup(target);
  const files=(await readdir(dir)).filter(x=>/^arcadia-.*\.sqlite$/.test(x)).sort().reverse();
  for(const old of files.slice(14)) await unlink(resolve(dir,old));
  console.log(`Backup creato: ${target}`);
} catch(e) { console.error('Backup fallito:',e); process.exitCode=1; }
finally { await pool.end(); }
