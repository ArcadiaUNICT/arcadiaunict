import type {Request,Response,NextFunction} from 'express';
import {pool} from '../config/db.js';
import type {Role,SafeUser} from '../types.js';
declare global{namespace Express{interface Request{user?:SafeUser}}}
export async function requireAuth(req:Request,res:Response,next:NextFunction){try{if(!req.session.userId)return res.status(401).json({error:'Autenticazione richiesta'});const q=await pool.query('SELECT u.id,u.email,u.full_name,m.role,m.active FROM users u JOIN memberships m ON m.user_id=u.id WHERE u.id=$1 AND u.disabled_at IS NULL',[req.session.userId]);const r=q.rows[0];if(!r||!r.active){req.session.destroy(()=>undefined);return res.status(401).json({error:'Account non attivo'});}req.user={id:r.id,email:r.email,fullName:r.full_name,role:r.role as Role,active:r.active};next();}catch(e){next(e);}}
export function requireRoles(...roles:Role[]){return(req:Request,res:Response,next:NextFunction)=>{if(!req.user||!roles.includes(req.user.role))return res.status(403).json({error:'Permessi insufficienti'});next();};}
export function requireCsrf(req:Request,res:Response,next:NextFunction){if(!req.session.csrfToken||req.get('x-csrf-token')!==req.session.csrfToken)return res.status(403).json({error:'Token CSRF non valido'});next();}
