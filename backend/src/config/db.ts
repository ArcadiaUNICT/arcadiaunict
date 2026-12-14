import Database from 'better-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { env } from './env.js';

const filename = resolve(env.DATABASE_PATH);
mkdirSync(dirname(filename), { recursive: true });
const db = new Database(filename);
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');
db.pragma('busy_timeout = 5000');
db.pragma('synchronous = FULL');

type QueryResult<T = Record<string, unknown>> = { rows: T[]; rowCount: number };

function adapt(sql: string) {
  return sql
    .replace(/\$(\d+)/g, '?')
    .replace(/::int\b/g, '')
    .replace(/\bnow\(\)/gi, 'CURRENT_TIMESTAMP');
}

function run<T = Record<string, unknown>>(sql: string, values: unknown[] = []): QueryResult<T> {
  const indexes = Array.from(sql.matchAll(/\$(\d+)/g), match => Number(match[1]) - 1);
  const normalized = (indexes.length ? indexes.map(index => values[index]) : values)
    .map(value => typeof value === 'boolean' ? (value ? 1 : 0) : value);
  const statement = db.prepare(adapt(sql));

  if (/^\s*(SELECT|PRAGMA|WITH)\b/i.test(sql) || /\bRETURNING\b/i.test(sql)) {
    const rows = statement.all(...normalized) as T[];
    return { rows, rowCount: rows.length };
  }

  const result = statement.run(...normalized);
  return { rows: [], rowCount: Number(result.changes) };
}

export const pool = {
  query: async <T = Record<string, unknown>>(sql: string, values: unknown[] = []) => run<T>(sql, values),
  connect: async () => ({
    query: async <T = Record<string, unknown>>(sql: string, values: unknown[] = []) => {
      if (/^\s*BEGIN\b/i.test(sql)) { db.exec('BEGIN IMMEDIATE'); return { rows: [], rowCount: 0 } as QueryResult<T>; }
      if (/^\s*COMMIT\b/i.test(sql)) { db.exec('COMMIT'); return { rows: [], rowCount: 0 } as QueryResult<T>; }
      if (/^\s*ROLLBACK\b/i.test(sql)) { db.exec('ROLLBACK'); return { rows: [], rowCount: 0 } as QueryResult<T>; }
      return run<T>(sql, values);
    },
    release: () => undefined
  }),
  end: async () => { db.pragma('wal_checkpoint(TRUNCATE)'); db.close(); },
  raw: db
};
