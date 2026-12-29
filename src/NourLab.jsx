import React,{useState,useRef,useEffect} from 'react';
import './nour-identity.css';

const panels=[
 {id:'build',label:'Build',caption:'RAWAQA / live commerce',title:'An idea that becomes a real product.',img:'/Featured_Projects/rawaqa-live.webp',href:'#projects',sub:'NEXT.JS / POSTGRESQL / WORKERS'},
 {id:'think',label:'Think',caption:'MIND SPACE / systems',title:'The architecture behind the interface.',img:null,href:'#mind',sub:'QUESTIONS / DESIGN / VERIFICATION'},
 {id:'share',label:'Share',caption:'GDG BANHA / community',title:'What I learn is worth sharing.',img:'/GDG_Photos/3.jpeg',href:'#experience',sub:'WORKSHOPS / REAL PEOPLE / LEARNING'},
];
export function NourHeroVisual(){
 const [selected,setSelected]=useState(0),p=panels[selected];
 return <figure className="nl-hero-stage" aria-label="Explore Nour's work and interests">
   <div className="nl-stage-top"><div className="nl-stage-ident"><span className="nl-live-dot"/> N / I <b>FIELD LAB</b></div><span>0{selected+1} / 03</span></div>
   <div className="nl-stage-art"><svg className="nl-stage-svg" viewBox="0 0 480 420" aria-hidden="true"><defs><linearGradient id="nlN"><stop stopColor="#658bf3"/><stop offset="1" stopColor="#9bc7ff"/></linearGradient></defs><circle cx="240" cy="208" r="153" fill="none" stroke="#779fea" strokeOpacity=".18" strokeDasharray="3 8"/><circle cx="240" cy="208" r="185" fill="none" stroke="#779fea" strokeOpacity=".15"/><path d="M90 65H55V125M390 65H425V125M90 355H55V295M390 355H425V295" fill="none" stroke="#a4bfff" strokeOpacity=".5"/><path d="M126 318V105L350 318V105" fill="none" stroke="url(#nlN)" strokeWidth="21" strokeLinecap="square" strokeLinejoin="round" opacity=".32"/><g className="nl-orbit"><circle cx="240" cy="23" r="4" fill="#edbc80"/><circle cx="240" cy="393" r="3" fill="#9fc4ff"/></g><path d="M55 125H89L121 157M425 295H391L359 263" stroke="#edbc80" strokeOpacity=".55" fill="none"/></svg>
   <div className="nl-stage-window" key={p.id}><div className="nl-window-bar"><span><i/><i/><i/></span><small>{p.caption}</small></div>{p.img?<img src={p.img} alt={p.caption+' project image'} decoding="async" fetchPriority={selected===0?'high':'auto'}/>:<div className="nl-architecture"><div>INTERFACE</div><span>↓</span><div>LOGIC / API</div><span>↓</span><div>DATA / STATE</div></div>}<div className="nl-window-caption">{p.title}</div></div></div>
   <div className="nl-stage-controls" role="group" aria-label="Choose an interest">{panels.map((x,i)=><button key={x.id} type="button" aria-pressed={i===selected} onClick={()=>setSelected(i)}><small>0{i+1}</small>{x.label}<span>{i===selected?'●':'○'}</span></button>)}</div><figcaption><span>{p.sub}</span><a href={p.href}>Explore ↗</a></figcaption>
 </figure>
}
function simulate(stock,requests){
 const naiveAccepted=stock>0?requests:0;
 const safeAccepted=Math.min(stock,requests);
 return {stock,requests,naive:{accepted:naiveAccepted,rejected:requests-naiveAccepted,remaining:stock-naiveAccepted,oversold:Math.max(0,naiveAccepted-stock)},safe:{accepted:safeAccepted,rejected:requests-safeAccepted,remaining:stock-safeAccepted,oversold:0}}
}
function Meter({label,value,total,kind}){return <div className="nl-meter"><div><span>{label}</span><strong>{value}</strong></div><div className="nl-meter-track"><i className={kind} style={{width:Math.max(0,Math.min(100,100*value/Math.max(total,1)))+'%'}}/></div></div>}
export function ExperimentLab(){
 const [stock,setStock]=useState(8),[requests,setRequests]=useState(30),[result,setResult]=useState(()=>simulate(8,30)),[run,setRun]=useState(0),[step,setStep]=useState(0);
 const [running,setRunning]=useState(false), timer=useRef(null);
 useEffect(()=>()=>clearTimeout(timer.current),[]);
 function execute(){clearTimeout(timer.current);setStep(0);setRunning(true);const next=simulate(stock,requests);if(matchMedia('(prefers-reduced-motion: reduce)').matches){setResult(next);setRun(v=>v+1);setRunning(false);return}timer.current=setTimeout(()=>{setResult(next);setRun(v=>v+1);setRunning(false)},350)}
 function reset(){clearTimeout(timer.current);setStock(8);setRequests(30);setResult(simulate(8,30));setStep(0);setRunning(false);setRun(v=>v+1)}
 const steps=[['01','Read inventory','An unsafe implementation lets all '+result.requests+' buyers read the same '+result.stock+' available units before anyone writes.'],['02','Make the reservation atomic','A transaction serializes the critical inventory update. Each request checks the stock against the latest committed state.'],['03','Verify the invariant','Accepted orders: '+result.safe.accepted+'. Remaining stock: '+result.safe.remaining+'. The sum is '+(result.safe.accepted+result.safe.remaining)+', exactly the starting inventory. No overselling.']];
 return <section id="lab" className="nl-lab" aria-labelledby="nl-lab-title">
  <div className="nl-lab-heading"><div><div className="nl-overline"><span className="nl-live-dot"/> EXPERIMENT 001 / SYSTEMS</div><h2 id="nl-lab-title">What if everyone<br/>clicked <em>buy</em> at once?</h2></div><p>Don't take my word for it. Change the inputs and see why a system can appear to work, yet fail under concurrency.</p></div>
  <div className="nl-lab-console">
   <header className="nl-console-head"><div><span className="nl-live-dot"/> INVENTORY RACE / SANDBOX</div><span className="nl-console-status">LOCAL SIMULATION · NO LIVE ORDERS</span></header>
   <div className="nl-lab-grid"><div className="nl-lab-settings"><div className="nl-micro">INPUT / HYPOTHESIS</div><label htmlFor="nl-stock">Units in stock <strong>{stock}</strong></label><input id="nl-stock" type="range" min="1" max="20" step="1" value={stock} onChange={e=>setStock(Number(e.target.value))}/><div className="nl-range-label"><span>1</span><span>20</span></div><label htmlFor="nl-demand">Simultaneous shoppers <strong>{requests}</strong></label><input id="nl-demand" type="range" min="1" max="100" step="1" value={requests} onChange={e=>setRequests(Number(e.target.value))}/><div className="nl-range-label"><span>1</span><span>100</span></div><div className="nl-lab-actions"><button className="nl-run" onClick={execute} type="button" disabled={running}>{running?'Testing…':'Run experiment'} <span>↗</span></button><button className="nl-reset" type="button" onClick={reset}>Reset</button></div><p className="nl-small">Every shopper requests one unit. The race is modeled in your browser, not a live load test.</p></div>
   <div className="nl-lab-result" aria-busy={running} key={run}><div className="nl-result-head"><span className="nl-micro">OUTPUT / OBSERVATION</span><span>{result.requests} shoppers · {result.stock} units</span></div><div className="nl-lab-cards"><article className="nl-test-card nl-unprotected"><small>STRATEGY A / READ THEN WRITE</small><strong>{result.naive.accepted}</strong><p>Orders accepted</p><Meter label="Oversold units" value={result.naive.oversold} total={result.requests} kind="nl-bad"/><div className="nl-invariant">{result.naive.oversold>0?'⚠ Inventory inconsistency':'✓ No overselling in this run'}</div></article><article className="nl-test-card nl-atomic"><small>STRATEGY B / ATOMIC UPDATE</small><strong>{result.safe.accepted}</strong><p>Orders accepted</p><Meter label="Requests rejected safely" value={result.safe.rejected} total={result.requests} kind="nl-good"/><div className="nl-invariant good">✓ {result.safe.remaining} left · no oversell</div></article></div><div className="nl-verdict" role="status"><strong>{result.naive.oversold>0?'The bug appears under pressure.':'No conflict in this scenario.'}</strong><span>Atomic reservation preserves the stock invariant regardless of arrival count.</span></div></div></div>
   <div className="nl-trace"><div className="nl-trace-tabs" role="group" aria-label="Trace the experiment">{steps.map(([n,title],i)=><button key={n} type="button" aria-pressed={i===step} onClick={()=>setStep(i)}><small>{n}</small><span>{title}</span></button>)}</div><p key={step}>{steps[step][2]}</p></div>
  </div><div className="nl-lab-footer"><span>INSPIRED BY REAL INVENTORY & PERFORMANCE WORK ON RAWAQA.</span><a href="#projects">See the full project ↗</a></div>
 </section>
}

