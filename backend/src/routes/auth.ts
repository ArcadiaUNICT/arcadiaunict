import { Router } from 'express';
import { randomBytes } from 'node:crypto';
import { z } from 'zod';
import bcrypt from 'bcryptjs';
import { rateLimit } from 'express-rate-limit';
import { pool } from '../config/db.js';
import { env } from '../config/env.js';
import { requireAuth, requireCsrf } from '../middleware/auth.js';
import type { Role } from '../types.js';

interface UserRow {
  id: string;
  email: string;
  password_hash: string;
  full_name: string;
}

interface MembershipRow {
  role: Role;
  active: boolean | number;
}

export const authRouter = Router();

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 8,
  standardHeaders: 'draft-8',
  legacyHeaders: false
});

const schema = z.object({
  email: z.string().email().max(254),
  password: z.string().min(1).max(200)
});

authRouter.get('/csrf', (req, res) => {
  req.session.csrfToken ??= randomBytes(32).toString('hex');
  res.json({ csrfToken: req.session.csrfToken });
});

authRouter.post('/login', limiter, requireCsrf, async (req, res, next) => {
  try {
    const p = schema.safeParse(req.body);

    if (!p.success) {
      return res.status(400).json({
        error: 'Credenziali non valide'
      });
    }

    const q = await pool.query<UserRow>(
      `SELECT id, email, password_hash, full_name
       FROM users
       WHERE email = $1 AND disabled_at IS NULL`,
      [p.data.email.trim().toLowerCase()]
    );

    const user = q.rows[0];

    if (!user) {
      return res.status(401).json({
        error: 'Email o password non corretti'
      });
    }

    if (!(await bcrypt.compare(p.data.password, user.password_hash))) {
      return res.status(401).json({
        error: 'Email o password non corretti'
      });
    }

    const membership = await pool.query<MembershipRow>(
      'SELECT role, active FROM memberships WHERE user_id = $1',
      [user.id]
    );

    const member = membership.rows[0];

    if (!member?.active) {
      return res.status(403).json({
        error: 'Account in attesa di attivazione'
      });
    }

    await new Promise<void>((resolve, reject) => {
      req.session.regenerate(error =>
        error ? reject(error) : resolve()
      );
    });

    req.session.userId = user.id;
    req.session.csrfToken = randomBytes(32).toString('hex');

    await pool.query(
      `INSERT INTO audit_logs(actor_id, action, entity_type, entity_id)
       VALUES($1, $2, $3, $1)`,
      [user.id, 'auth.login', 'user']
    );

    res.json({
      user: {
        id: user.id,
        email: user.email,
        fullName: user.full_name,
        role: member.role
      }
    });

  } catch (error) {
    next(error);
  }
});

authRouter.get('/me', requireAuth, (req, res) => {
  res.json({ user: req.user });
});

authRouter.post('/logout', requireAuth, requireCsrf, async (req, res, next) => {
  try {
    const id = req.session.userId;

    await new Promise<void>((resolve, reject) => {
      req.session.destroy(error =>
        error ? reject(error) : resolve()
      );
    });

    res.clearCookie(env.SESSION_COOKIE_NAME, {
      path: '/'
    });

    if (id) {
      await pool.query(
        `INSERT INTO audit_logs(actor_id, action, entity_type, entity_id)
         VALUES($1, 'auth.logout', 'user', $1)`,
        [id]
      );
    }

    res.status(204).end();

  } catch (error) {
    next(error);
  }
});