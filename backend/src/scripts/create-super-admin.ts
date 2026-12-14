import { createInterface } from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { pool } from '../config/db.js';

interface CountRow {
  n: number;
}

interface InsertRow {
  id: string;
}

const rl = createInterface({ input, output });

try {
  const n = await pool.query<CountRow>(
    "SELECT count(*)::int n FROM memberships WHERE role='super_admin'"
  );

  if (n.rows[0].n > 0) {
    throw new Error('Un Super Admin esiste già: bootstrap bloccato.');
  }

  const email = z.string().email().parse(
    (await rl.question('Email Super Admin: ')).trim().toLowerCase()
  );

  const name = z.string().min(2).max(120).parse(
    (await rl.question('Nome completo: ')).trim()
  );

  const password = await rl.question('Password (minimo 14 caratteri): ');

  if (password.length < 14) {
    throw new Error('Password troppo corta.');
  }

  const hash = await bcrypt.hash(password, 12);
  const c = await pool.connect();

  try {
    await c.query('BEGIN');

    const u = await c.query<InsertRow>(
      'INSERT INTO users(email,password_hash,full_name) VALUES($1,$2,$3) RETURNING id',
      [email, hash, name]
    );

    const userId = u.rows[0].id;

    await c.query(
      "INSERT INTO memberships(user_id,role,active) VALUES($1,'super_admin',true)",
      [userId]
    );

    await c.query(
      "INSERT INTO audit_logs(actor_id,action,entity_type,entity_id) VALUES($1,'bootstrap.super_admin_created','user',$1)",
      [userId]
    );

    await c.query('COMMIT');

    console.log('Super Admin creato correttamente.');
  } catch (e) {
    await c.query('ROLLBACK');
    throw e;
  } finally {
    c.release();
  }
} catch (e) {
  console.error(e instanceof Error ? e.message : e);
  process.exitCode = 1;
} finally {
  rl.close();
  await pool.end();
}
