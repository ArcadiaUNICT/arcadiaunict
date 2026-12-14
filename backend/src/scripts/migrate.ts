import { readFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pool } from '../config/db.js';
const file = resolve(dirname(fileURLToPath(import.meta.url)), '../../migrations/001_initial.sql');
try {
  await pool.raw.exec(await readFile(file, 'utf8'));
  await pool.query("INSERT OR IGNORE INTO schema_migrations(name) VALUES($1)", ['001_initial.sql']);
  console.log('Database SQLite inizializzato.');
} catch (error) { console.error(error); process.exitCode = 1; }
finally { await pool.end(); }
