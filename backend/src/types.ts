export type Role='super_admin'|'admin'|'responsabile'|'collaboratore'|'membro';
export type SafeUser={id:string;email:string;fullName:string;role:Role;active:boolean};
declare module 'express-session'{interface SessionData{userId?:string;csrfToken?:string}}

declare global { namespace Express { interface Request { user?: SafeUser } } }
