import express from 'express';
import helmet from 'helmet';
import cors from 'cors';
import session from 'express-session';
import connectSqlite3 from 'connect-sqlite3';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { rateLimit } from 'express-rate-limit';
import { env } from './config/env.js';
import { authRouter } from './routes/auth.js';
import { adminRouter } from './routes/admin.js';
const app=express();
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Arcadia UNICT API funzionante',
        status: 'online'
    });
});
app.disable('x-powered-by');
app.set('trust proxy',false);
app.use(helmet());
app.use(cors({origin:env.APP_ORIGIN,credentials:true,methods:['GET','POST','PATCH','OPTIONS'],allowedHeaders:['Content-Type','X-CSRF-Token']}));
app.use(express.json({limit:'20kb'}));
const sessionDir=resolve(env.DATABASE_PATH,'..'); mkdirSync(sessionDir,{recursive:true});
const SQLiteStore=connectSqlite3(session);
app.use(session({store:new SQLiteStore({db:'sessions.sqlite',dir:sessionDir,table:'sessions'}),name:env.SESSION_COOKIE_NAME,secret:env.SESSION_SECRET,resave:false,saveUninitialized:false,rolling:true,cookie:{httpOnly:true,secure:env.COOKIE_SECURE==='true',sameSite:env.COOKIE_SECURE==='true'?'none':'lax',maxAge:8*60*60*1000,path:'/'} }));
app.use('/api',rateLimit({windowMs:60000,limit:120,standardHeaders:'draft-8',legacyHeaders:false}));
app.get('/api/health',(_req,res)=>res.json({status:'ok',service:'arcadia-api',database:'sqlite'}));
app.use('/api/auth',authRouter); app.use('/api/admin',adminRouter);
app.use((_req,res)=>res.status(404).json({error:'Risorsa non trovata'}));
app.use((err:unknown,_req:express.Request,res:express.Response,_next:express.NextFunction)=>{console.error('API error:',err instanceof Error?err.message:'unknown');res.status(500).json({error:'Errore interno del server'});});
export {app};
