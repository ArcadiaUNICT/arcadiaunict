import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { pool } from '../config/db.js';

const rl = createInterface({ input, output });

type CountRow = Record<string, unknown> & { n: number };
type CreatedUserRow = Record<string, unknown> & { id: string };

try {
  const countResult = await pool.query<CountRow>(
    "SELECT count(*)::int AS n FROM memberships WHERE role = 'super_admin'",
  );
  if (countResult.rows[0].n > 0) {
    throw new Error('Un Super Admin esiste già: bootstrap bloccato.');
  }

  const email = z.string().email().parse(
    (await rl.question('Email Super Admin: ')).trim().toLowerCase(),
  );
  const name = z.string().min(2).max(120).parse(
    (await rl.question('Nome completo: ')).trim(),
  );
  const password = await rl.question('Password (minimo 14 caratteri): ');
  if (password.length < 14) {
    throw new Error('Password troppo corta.');
  }

  const passwordHash = await bcrypt.hash(password, 12);
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const userResult = await client.query<CreatedUserRow>(
      'INSERT INTO users(email, password_hash, full_name) VALUES($1, $2, $3) RETURNING id',
      [email, passwordHash, name],
    );
    const userId = userResult.rows[0].id;

    await client.query(
      "INSERT INTO memberships(user_id, role, active) VALUES($1, 'super_admin', true)",
      [userId],
    );
    await client.query(
      "INSERT INTO audit_logs(actor_id, action, entity_type, entity_id) VALUES($1, 'bootstrap.super_admin_created', 'user', $1)",
      [userId],
    );
    await client.query('COMMIT');
    console.log('Super Admin creato.');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
} finally {
  rl.close();
  await pool.end();
}
