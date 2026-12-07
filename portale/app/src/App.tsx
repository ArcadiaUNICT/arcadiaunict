import { useState } from 'react';
import './style.css';

type Section = 'Panoramica' | 'Membri' | 'Approvazioni' | 'Eventi' | 'Comunicazioni' | 'Documenti' | 'Impostazioni';
const sections: Section[] = ['Panoramica','Membri','Approvazioni','Eventi','Comunicazioni','Documenti','Impostazioni'];
const initialRequests = [
  { id: 1, name: 'Giulia Rossi', course: 'Medicina e Chirurgia', date: '06/12/2026', status: 'In attesa' },
  { id: 2, name: 'Marco Bianchi', course: 'Ingegneria Informatica', date: '05/12/2026', status: 'In attesa' },
  { id: 3, name: 'Sara Verdi', course: 'Giurisprudenza', date: '04/12/2026', status: 'In attesa' },
];
export default function App() {
 const [active,setActive]=useState<Section>('Panoramica');
 const [requests,setRequests]=useState(initialRequests);
 const [notice,setNotice]=useState('');
 const decide=(id:number,status:string)=>{setRequests(items=>items.map(x=>x.id===id?{...x,status}:x));setNotice('Anteprima: stato aggiornato solo nel browser. Nessun dato è stato salvato.');};
 return <div className="app-shell"><aside className="sidebar"><a className="brand" href="../../">ARCADIA <b>UNICT</b></a><div className="side-label">AREA ASSOCIATIVA</div><nav>{sections.map((s,i)=><button key={s} className={active===s?'selected':''} onClick={()=>setActive(s)}><span>{['⌂','♙','✓','▦','✉','▤','⚙'][i]}</span>{s}</button>)}</nav><div className="side-bottom"><span className="avatar">SA</span><div><strong>Super Admin</strong><small>Anteprima dimostrativa</small></div></div></aside>
 <main className="main"><header className="topbar"><div><small>ARCADIA UNICT / PORTALE</small><h1>{active}</h1></div><div className="top-actions"><span className="demo-pill">● DEMO · DATI FITTIZI</span><a href="../../">Sito pubblico ↗</a></div></header>
 {notice&&<div className="notice" role="status">{notice}<button onClick={()=>setNotice('')}>×</button></div>}
 {active==='Panoramica'&&<><section className="welcome"><div><span className="eyebrow">PANNELLO DI CONTROLLO</span><h2>Benvenuto nel portale Arcadia.</h2><p>Uno spazio di lavoro condiviso per organizzare le attività dell’associazione.</p></div><div className="welcome-mark">A</div></section><div className="stats"><article><small>MEMBRI ATTIVI</small><strong>128</strong><span>Dato dimostrativo</span></article><article><small>RICHIESTE IN ATTESA</small><strong>{requests.filter(x=>x.status==='In attesa').length}</strong><span>Da esaminare</span></article><article><small>EVENTI IN PROGRAMMA</small><strong>4</strong><span>Dato dimostrativo</span></article><article><small>COMUNICAZIONI</small><strong>12</strong><span>Dato dimostrativo</span></article></div><section className="panel"><div className="panel-head"><div><h3>Richieste di adesione</h3><p>Anteprima delle richieste ricevute</p></div><button className="text-button" onClick={()=>setActive('Approvazioni')}>Vedi tutte →</button></div><Requests requests={requests.slice(0,3)} decide={decide}/></section></>}
 {active==='Approvazioni'&&<section className="panel"><div className="panel-head"><div><h3>Richieste da esaminare</h3><p>Le decisioni qui sono temporanee e non vengono salvate.</p></div></div><Requests requests={requests} decide={decide}/></section>}
 {active!=='Panoramica'&&active!=='Approvazioni'&&<section className="panel placeholder"><div className="placeholder-icon">{['','♙','✓','▦','✉','▤','⚙'][sections.indexOf(active)]}</div><h2>{active}</h2><p>Questa sezione è prevista nell’architettura del portale. La funzionalità verrà implementata nei prossimi passaggi, dopo la definizione dei requisiti e dei permessi.</p><span className="demo-pill">SEZIONE IN SVILUPPO</span></section>}
 <footer>Arcadia UNICT · Anteprima interfaccia · Non utilizzare per dati reali</footer></main></div>;
}
function Requests({requests,decide}:{requests:{id:number,name:string,course:string,date:string,status:string}[],decide:(id:number,status:string)=>void}){return <div className="request-list">{requests.map(r=><div className="request" key={r.id}><div className="person"><span className="person-avatar">{r.name.split(' ').map(x=>x[0]).join('')}</span><div><strong>{r.name}</strong><small>{r.course} · {r.date}</small></div></div><span className={'status '+(r.status==='Approvata'?'approved':r.status==='Rifiutata'?'rejected':'pending')}>{r.status}</span><div className="row-actions"><button disabled={r.status!=='In attesa'} onClick={()=>decide(r.id,'Approvata')}>Approva</button><button className="reject" disabled={r.status!=='In attesa'} onClick={()=>decide(r.id,'Rifiutata')}>Rifiuta</button></div></div>)}</div>}
