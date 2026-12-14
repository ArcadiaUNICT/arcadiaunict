import type { Request, Response, NextFunction } from 'express';
import { pool } from '../config/db.js';
import type { Role, SafeUser } from '../types.js';

declare global {
  namespace Express {
    interface Request {
      user?: SafeUser;
    }
  }
}

type AuthRow = Record<string, unknown> & {
  id: string;
  email: string;
  full_name: string;
  role: Role;
  active: boolean;
};

export async function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const userId = req.session.userId;
    if (!userId) {
      return res.status(401).json({ error: 'Autenticazione richiesta' });
    }

    const result = await pool.query<AuthRow>(
      `SELECT u.id, u.email, u.full_name, m.role, m.active
       FROM users u
       JOIN memberships m ON m.user_id = u.id
       WHERE u.id = $1 AND u.disabled_at IS NULL`,
      [userId],
    );

    const row = result.rows[0];
    if (!row || !row.active) {
      req.session.destroy(() => undefined);
      return res.status(401).json({ error: 'Account non attivo' });
    }

    req.user = {
      id: row.id,
      email: row.email,
      fullName: row.full_name,
      role: row.role,
      active: row.active,
    };
    return next();
  } catch (error) {
    return next(error);
  }
}

export function requireRoles(...roles: Role[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ error: 'Permessi insufficienti' });
    }
    return next();
  };
}

export function requireCsrf(req: Request, res: Response, next: NextFunction) {
  if (!req.session.csrfToken || req.get('x-csrf-token') !== req.session.csrfToken) {
    return res.status(403).json({ error: 'Token CSRF non valido' });
  }
  return next();
}
