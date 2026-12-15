import { timingSafeEqual } from 'node:crypto';
import type { Request, Response, NextFunction } from 'express';
import { pool } from '../config/db.js';
import type { Role, SafeUser } from '../types.js';

interface UserRow {
  id: string;
  email: string;
  full_name: string;
  role: Role;
  active: boolean | number;
}

export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.session.userId) {
      return res.status(401).json({
        error: 'Autenticazione richiesta'
      });
    }

    const q = await pool.query<UserRow>(
      `SELECT u.id, u.email, u.full_name, m.role, m.active
       FROM users u
       JOIN memberships m ON m.user_id = u.id
       WHERE u.id = $1 AND u.disabled_at IS NULL`,
      [req.session.userId]
    );

    const row = q.rows[0];

    if (!row || !row.active) {
      await new Promise<void>(resolve =>
        req.session.destroy(() => resolve())
      );

      return res.status(401).json({
        error: 'Account non attivo'
      });
    }

    req.user = {
      id: row.id,
      email: row.email,
      fullName: row.full_name,
      role: row.role,
      active: Boolean(row.active)
    };

    next();

  } catch (error) {
    next(error);
  }
}

export function requireCsrf(
  req: Request,
  res: Response,
  next: NextFunction
) {
  const expected = req.session.csrfToken;
  const supplied = req.get('x-csrf-token');

  if (!expected || !supplied) {
    return res.status(403).json({
      error: 'Token di sicurezza mancante o non valido'
    });
  }

  const a = Buffer.from(expected);
  const b = Buffer.from(supplied);

  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return res.status(403).json({
      error: 'Token di sicurezza mancante o non valido'
    });
  }

  next();
}

export function requireRoles(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Permessi insufficienti'
      });
    }

    next();
  };
}

declare global {
  namespace Express {
    interface Request {
      user?: SafeUser;
    }
  }
}