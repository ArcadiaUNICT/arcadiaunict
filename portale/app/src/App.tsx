import { useMemo, useState } from 'react';
import './style.css';

type Section = 'Panoramica' | 'Membri' | 'Approvazioni' | 'Eventi' | 'Comunicazioni' | 'Documenti' | 'Impostazioni';
type Request = { id: number; name: string; course: string; date: string; status: 'In attesa' | 'Approvata' | 'Rifiutata' };
const sections: Section[] = ['Panoramica','Membri','Approvazioni','Eventi','Comunicazioni','Documenti','Impostazioni'];
const initial: Request[] = [
 {id:1,name:'Giulia Rossi',course:'Medicina e Chirurgia',date:'06/12/2026',status:'In attesa'},
 {id:2,name:'Marco Bianchi',course:'Ingegneria Informatica',date:'05/12/2026',status:'In attesa'},
 {id:3,name:'Sara Verdi',course:'Giurisprudenza',date:'04/12/2026',status:'In attesa'},
 {id:4,name:'Luca Romano',course:'Economia',date:'02/12/2026',status:'Approvata'}
];
const members = [
 ['Elena Conti','Scienze della formazione','Responsabile','Attivo'],
 ['Luca Romano','Economia','Collaboratore','Attivo'],
 ['Giulia Rossi','Medicina e Chirurgia','Membro','In attesa'],
 ['Marco Bianchi','Ingegneria Informatica','Membro','In attesa'],
 ['Sara Verdi','Giurisprudenza','Membro','In attesa']
];
const initials = (s:string) => s.split(' ').map(x=>x[0]).join('').slice(0,2);
export default function App() {
 const [active,setActive]=useState<Section>('Panoramica');
 const [requests,setRequests]=useState<Request[]>(initial);
 const [query,setQuery]=useState('');
 const [filter,setFilter]=useState('Tutte');
 const [notice,setNotice]=useState('');
 const pending=requests.filter(r=>r.status==='In attesa').length;
 const decide=(id:number,status:'Approvata'|'Rifiutata')=>{
  setRequests(old=>old.map(r=>r.id===id?{...r,status}:r));
  setNotice(`Richiesta ${status.toLowerCase()}. Modifica temporanea: non viene salvata su un server.`);
 };
 const filtered=useMemo(()=>requests.filter(r=>(filter==='Tutte'||r.status===filter)&&`${r.name} ${r.course}`.toLowerCase().includes(query.toLowerCase())),[requests,filter,query]);
 const nav=(s:Section)=>{setActive(s);setQuery('');setFilter('Tutte');};
 return <div className="app-shell">
  <aside className="sidebar"><a className="brand" href="../../">ARCADIA <b>UNICT</b></a><div className="side-label">AREA ASSOCIATIVA</div>
   <nav>{sections.map((s,i)=><button key={s} className={active===s?'selected':''} onClick={()=>nav(s)}><span>{['⌂','♙','✓','▦','✉','▤','⚙'][i]}</span>{s}{s==='Approvazioni'&&pending>0&&<i>{pending}</i>}</button>)}</nav>
   <div className="side-bottom"><span className="avatar">SA</span><div><strong>Super Admin</strong><small>Profilo dimostrativo</small></div></div>
  </aside>
  <main className="main"><header className="topbar"><div><small>ARCADIA UNICT / PORTALE</small><h1>{active}</h1></div><div className="top-actions"><span className="demo-pill">● AMBIENTE DEMO</span><a href="../../">Sito pubblico ↗</a></div></header>
   {notice&&<div className="notice" role="status">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
   {active==='Panoramica'&&<><section className="welcome"><div><span className="eyebrow">PANNELLO DI CONTROLLO</span><h2>Benvenuto nel portale Arcadia.</h2><p>Uno spazio di lavoro per coordinare le attività dell’associazione.</p></div><div className="welcome-mark">A</div></section>
    <div className="stats"><Stat label="MEMBRI ATTIVI" value="128" note="Dato dimostrativo" icon="♙"/><Stat label="RICHIESTE IN ATTESA" value={String(pending)} note="Da esaminare" icon="✓"/><Stat label="EVENTI IN PROGRAMMA" value="4" note="Dato dimostrativo" icon="▦"/><Stat label="COMUNICAZIONI" value="12" note="Dato dimostrativo" icon="✉"/></div>
    <div className="dashboard-grid"><section className="panel"><div className="panel-head"><div><h3>Richieste recenti</h3><p>Le ultime richieste ricevute</p></div><button className="text-button" onClick={()=>nav('Approvazioni')}>Apri approvazioni →</button></div><RequestTable rows={requests.filter(r=>r.status==='In attesa').slice(0,3)} decide={decide}/></section><section className="panel quick-panel"><div className="panel-head"><div><h3>Accessi rapidi</h3><p>Strumenti di gestione</p></div></div>{sections.slice(1).map(s=><button className="quick-link" key={s} onClick={()=>nav(s)}>{s}<b>→</b></button>)}</section></div></>}
   {active==='Approvazioni'&&<section className="panel"><div className="panel-head"><div><h3>Richieste di adesione</h3><p>Esamina le richieste di esempio.</p></div><span className="count-badge">{pending} in attesa</span></div><div className="toolbar"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cerca per nome o corso…"/><select value={filter} onChange={e=>setFilter(e.target.value)}><option>Tutte</option><option>In attesa</option><option>Approvata</option><option>Rifiutata</option></select></div><RequestTable rows={filtered} decide={decide}/></section>}
   {active==='Membri'&&<section className="panel"><div className="panel-head"><div><h3>Elenco membri</h3><p>Profili e ruoli dimostrativi.</p></div><span className="demo-pill">DATI FITTIZI</span></div><div className="toolbar"><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cerca per nome o corso…"/></div><div className="table-wrap"><table><thead><tr><th>PERSONA</th><th>RUOLO</th><th>STATO</th></tr></thead><tbody>{members.filter(m=>m.join(' ').toLowerCase().includes(query.toLowerCase())).map(m=><tr key={m[0]}><td><div className="person"><span className="person-avatar">{initials(m[0])}</span><div><strong>{m[0]}</strong><small>{m[1]}</small></div></div></td><td>{m[2]}</td><td><span className={`status ${m[3]==='Attivo'?'approved':'pending'}`}>{m[3]}</span></td></tr>)}</tbody></table></div></section>}
   {['Eventi','Comunicazioni','Documenti'].includes(active)&&<section className="panel"><div className="panel-head"><div><h3>{active}</h3><p>{active==='Eventi'?'Organizzazione delle attività associative.':active==='Comunicazioni'?'Avvisi e comunicazioni agli associati.':'Archivio di documenti e materiali.'}</p></div><span className="demo-pill">IN SVILUPPO</span></div><div className="placeholder"><div className="placeholder-icon">{active==='Eventi'?'▦':active==='Comunicazioni'?'✉':'▤'}</div><h2>Sezione {active.toLowerCase()}</h2><p>La struttura visiva è predisposta. Le funzioni di creazione, invio e archiviazione saranno collegate a servizi protetti nella fase backend.</p><button className="primary-button" onClick={()=>setNotice(`La gestione ${active.toLowerCase()} sarà attivata dopo la configurazione del backend.`)}>＋ Nuovo elemento</button></div></section>}
   {active==='Impostazioni'&&<section className="panel"><div className="panel-head"><div><h3>Impostazioni e sicurezza</h3><p>Configurazione prevista per il portale Arcadia.</p></div></div><Setting title="Super Admin" desc="Un solo Super Admin iniziale con controllo complessivo." state="Previsto"/><Setting title="Approvazione delle operazioni sensibili" desc="Le richieste saranno sottoposte al Super Admin." state="Da implementare"/><Setting title="Registro attività" desc="Tracciamento delle azioni amministrative." state="Da implementare"/><div className="security-note">Questa anteprima non autentica gli utenti e non applica permessi reali. Non inserire dati personali.</div></section>}
   <footer>Arcadia UNICT · Anteprima interfaccia · Dati fittizi · Nessuna operazione viene salvata</footer>
  </main></div>;
}
function Stat({label,value,note,icon}:{label:string;value:string;note:string;icon:string}){return <article className="stat-card"><div className="stat-top"><small>{label}</small><span>{icon}</span></div><strong>{value}</strong><em>{note}</em></article>}
function RequestTable({rows,decide}:{rows:Request[];decide:(id:number,status:'Approvata'|'Rifiutata')=>void}){return <div className="table-wrap"><table><thead><tr><th>RICHIEDENTE</th><th>DATA</th><th>STATO</th><th>AZIONI</th></tr></thead><tbody>{rows.map(r=><tr key={r.id}><td><div className="person"><span className="person-avatar">{initials(r.name)}</span><div><strong>{r.name}</strong><small>{r.course}</small></div></div></td><td>{r.date}</td><td><span className={`status ${r.status==='Approvata'?'approved':r.status==='Rifiutata'?'rejected':'pending'}`}>{r.status}</span></td><td><div className="row-actions"><button disabled={r.status!=='In attesa'} onClick={()=>decide(r.id,'Approvata')}>Approva</button><button className="reject" disabled={r.status!=='In attesa'} onClick={()=>decide(r.id,'Rifiutata')}>Rifiuta</button></div></td></tr>)}</tbody></table>{rows.length===0&&<div className="empty">Nessun risultato.</div>}</div>}
function Setting({title,desc,state}:{title:string;desc:string;state:string}){return <div className="setting-row"><div><strong>{title}</strong><p>{desc}</p></div><span className={`status ${state==='Previsto'?'approved':'pending'}`}>{state}</span></div>}
