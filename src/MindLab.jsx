import React, { useEffect, useRef, useState } from 'react';
import './mind-lab.css';

const lenses = [
  { id: 'systems', number: '01', label: 'Systems', title: 'What happens behind the screen?', desc: 'I like tracing an experience all the way from a click to the data behind it. RAWAQA is a real example: an interface, a Worker, a database, and the services that keep orders moving.', project: 'RAWAQA', href: '#projects', nodes: ['Storefront', 'Worker API', 'PostgreSQL'], note: 'An architecture sketch of the deployed commerce project.', accent: '#9ddbd1' },
  { id: 'interface', number: '02', label: 'Interfaces', title: 'Can complexity feel simple?', desc: 'I think about the moment someone opens a website, not just the screen itself. Responsive layouts, movement with purpose, and clear feedback make the difference.', project: 'Portfolio + RAWAQA', href: '#projects', nodes: ['Understand', 'Prototype', 'Refine'], note: 'A design loop: make the next interaction easier.', accent: '#a9bdf4' },
  { id: 'experiments', number: '03', label: 'Experiments', title: 'What if we try it differently?', desc: 'I learn by making things, asking why they work, and challenging my own assumptions. AI is part of that workflow, with verification rather than blind trust.', project: 'Explore the code', href: 'https://github.com/Nour-ibrahem30', nodes: ['Hypothesis', 'Build', 'Verify'], note: 'The work is not finished until it has been tested.', accent: '#e4c09f' },
  { id: 'people', number: '04', label: 'People', title: 'Who does this help?', desc: 'Code is more meaningful when it solves a real problem. The YLY registration system and GDG workshops are examples of building and learning with people.', project: 'YLY + GDG Banha', href: '#experience', nodes: ['Listen', 'Make', 'Share'], note: 'Start with people; return to people.', accent: '#b7d8ac' },
];
export default function MindLab(){
 const [selected,setSelected]=useState(0);
 const item=lenses[selected];
 const refs=useRef([]);
 function key(e,index){let next=index;if(e.key==='ArrowRight'||e.key==='ArrowDown')next=(index+1)%lenses.length;else if(e.key==='ArrowLeft'||e.key==='ArrowUp')next=(index+lenses.length-1)%lenses.length;else if(e.key==='Home')next=0;else if(e.key==='End')next=lenses.length-1;else return;e.preventDefault();setSelected(next);refs.current[next]?.focus()}
 return <section className="ml-section" id="mind" aria-labelledby="mind-title">
   <div className="ml-top"><div><span className="ml-eyebrow"><i/> FIELD NOTE 01 / THE MIND SPACE</span><h2 id="mind-title">Not one<br/>way of <em>thinking.</em></h2></div><p>Four connected ways I look at a problem. Pick a lens and see how it appears in my work.</p></div>
   <div className="ml-workspace" style={{'--lens':item.accent}}>
     <div className="ml-map"><span className="ml-micro">INTERACTIVE INDEX</span><div className="ml-grid"/>
       <svg className="ml-circuit" viewBox="0 0 460 420" aria-hidden="true"><defs><linearGradient id="mlStroke"><stop stopColor="#9ddbd1" stopOpacity=".28"/><stop offset=".5" stopColor="#9ddbd1" stopOpacity=".85"/><stop offset="1" stopColor="#a9bdf4" stopOpacity=".22"/></linearGradient></defs><circle cx="230" cy="210" r="120" fill="none" stroke="url(#mlStroke)" strokeDasharray="4 8"/><circle cx="230" cy="210" r="166" fill="none" stroke="#728b962f"/><path d="M230 210 L115 90 M230 210 L345 90 M230 210 L115 330 M230 210 L345 330" stroke="#73959d" strokeOpacity=".42" fill="none"/><path key={item.id} d={["M230 210 L115 90","M230 210 L345 90","M230 210 L115 330","M230 210 L345 330"][selected]} className="ml-active-trace" stroke={item.accent} strokeWidth="2" strokeLinecap="round" fill="none" pathLength="1"/><circle cx="230" cy="210" r="52" fill="#132a31" stroke="#8ec9c7" strokeWidth="1.2"/></svg>
       <div className="ml-core" aria-hidden="true">N<span>.</span><small>WHY?</small></div>
       <div role="tablist" aria-label="Explore the mind space" className="ml-orbit-tabs">{lenses.map((l,i)=><button role="tab" type="button" key={l.id} ref={el=>refs.current[i]=el} id={'ml-tab-'+l.id} aria-controls="ml-panel" aria-selected={selected===i} tabIndex={selected===i?0:-1} onKeyDown={e=>key(e,i)} onClick={()=>setSelected(i)} className={'ml-node ml-node-'+i+(selected===i?' ml-current':'')}><span>{l.number}</span>{l.label}<b aria-hidden="true">{selected===i?'●':'○'}</b></button>)}</div>
       <div className="ml-map-caption">SELECT A LENS <span>01—04</span></div>
     </div>
     <div className="ml-panel" id="ml-panel" role="tabpanel" aria-labelledby={'ml-tab-'+item.id} style={{'--lens':item.accent}}><div key={item.id} className="ml-panel-inner">
       <span className="ml-micro">{item.number} / {item.label.toUpperCase()}</span><h3>{item.title}</h3><p>{item.desc}</p>
       <div className="ml-flow" aria-label={item.nodes.join(' then ')}>{item.nodes.map((n,i)=><React.Fragment key={n}><span>{n}</span>{i<item.nodes.length-1&&<b aria-hidden="true">→</b>}</React.Fragment>)}</div>
       <p className="ml-note">{item.note}</p><a href={item.href} className="ml-link">Explore {item.project} <span aria-hidden="true">↗</span></a>
     </div></div>
   </div><div className="ml-bottom"><span>Observe.</span><span>Question.</span><span>Build.</span><span>Verify.</span></div>
 </section>
}
export function ProjectDetails({p,onClose}) {
 const ref=useRef(null);
 useEffect(()=>{const dlg=ref.current;const previous=document.activeElement;dlg.showModal();return()=>{if(dlg.open)dlg.close();previous?.focus()}},[]);
 const caseData={
 'RAWAQA':{question:'How can an online store feel effortless without hiding the complexity behind it?',role:'Front-end development, UI/UX and AI-assisted backend implementation and verification.',points:['Responsive Arabic / English commerce experience', 'Product, cart, checkout and admin workflows', 'Cloudflare Workers API with Neon PostgreSQL; tested and refined under simulated load']},
 'YLY_Reg':{question:'How can a registration process be simpler for both attendees and organizers?',role:'Registration interface and QR-enabled event workflows.',points:['QR-enabled registration','Event attendance','Volunteer and event coordination']},
 'Portflio-3d':{question:'What if a portfolio became a space to explore?',role:'Personal interface and motion experiments.',points:['Interactive presentation','Web experiences','Personal visual identity']}
 };
 const d=caseData[p.id];
 return <dialog ref={ref} className="ml-dialog" onCancel={e=>{e.preventDefault();onClose()}} onClick={e=>{if(e.target===e.currentTarget)onClose()}} aria-labelledby="ml-project-title"><div className="ml-dialog-inner"><div className="ml-dialog-top"><span className="ml-micro">PROJECT FILE / {p.name}</span><button type="button" autoFocus onClick={onClose} aria-label="Close project details">Close <span>×</span></button></div><img src={p.image} alt={p.name+' screenshot'} className="ml-case-image"/><h2 id="ml-project-title">{p.name}</h2><div className="ml-case-tags">{p.tags.map(t=><span key={t}>{t}</span>)}</div>{d&&<><small>THE QUESTION</small><h3>{d.question}</h3><small>MY ROLE</small><p>{d.role}</p><small>THE WORK</small><ul>{d.points.map(n=><li key={n}>{n}</li>)}</ul></>}{!d&&<p>{p.desc}</p>}<div className="ni-actions">{p.live&&<a href={p.live} target="_blank" rel="noopener noreferrer" className="ni-btn">Live website ↗</a>}<a href={'https://github.com/Nour-ibrahem30/'+p.id} target="_blank" rel="noopener noreferrer" className="ni-btn ni-outline">GitHub ↗</a></div></div></dialog>
}

