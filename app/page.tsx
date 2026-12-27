"use client";
import {useEffect,useMemo,useState} from "react";
type Result=any;
const templates:{[k:string]:number[]}={
 "College ERP":[12,10,8,7,8,18,45,95,150,190,210,205,180,160,170,195,220,200,145,90,55,35,22,15],
 "Food delivery":[18,12,8,6,8,15,28,45,70,95,110,125,140,155,180,220,260,300,280,230,160,95,55,30],
 "Custom example":[10,8,6,5,8,15,25,40,65,90,110,120,115,105,100,110,130,150,135,100,70,45,25,15]
};
const fmt=(n:number)=>"₹"+Number(n||0).toLocaleString("en-IN",{maximumFractionDigits:2});
export default function Home(){
 const [name,setName]=useState("College ERP workload"),[users,setUsers]=useState(800),[storage,setStorage]=useState(100),[out,setOut]=useState(250);
 const [os,setOs]=useState(false),[campus,setCampus]=useState(false),[template,setTemplate]=useState("College ERP");
 const [traffic,setTraffic]=useState<number[]>(templates["College ERP"]),[result,setResult]=useState<Result>(null);
 const [scenarios,setScenarios]=useState<any[]>([]),[message,setMessage]=useState(""),[busy,setBusy]=useState(false);
 const workload=useMemo(()=>({name,users,traffic,storageGb:storage,dataOutGb:out,needsOsControl:os,dataOnCampus:campus}),[name,users,traffic,storage,out,os,campus]);
 async function load(){try{const r=await fetch("/api/scenarios");if(r.ok)setScenarios(await r.json())}catch{}}
 useEffect(()=>{load()},[]);
 async function calculate(){setBusy(true);setMessage("");try{const r=await fetch("/api/estimate",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(workload)});const d=await r.json();if(!r.ok)throw new Error(d.error);setResult(d)}catch(e:any){setMessage(e.message||"Unable to estimate")}finally{setBusy(false)}}
 async function save(){setBusy(true);try{const r=await fetch("/api/scenarios",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(workload)});const d=await r.json();if(!r.ok)throw new Error(d.error);setMessage("Scenario saved. Share URL: "+location.origin+"/scenario/"+d.id);await load()}catch(e:any){setMessage(e.message)}finally{setBusy(false)}}
 function chooseTemplate(v:string){setTemplate(v);setTraffic(templates[v]||templates["College ERP"])}
 return <main className="shell">
  <header className="top"><div><div className="eyebrow">ABES CLOUD HACKATHON 2026 · PROBLEM 2</div><h1>CloudWise</h1><p>Cloud service-model and cost advisor</p></div><a href="/how-we-decide">How we decide ↗</a></header>
  <section className="hero"><div><span className="pill">SIMULATED PRICING · NO REAL CHARGES</span><h2>Make a smarter cloud decision.</h2><p>Model your workload, compare cloud costs and understand how elasticity responds to changing traffic.</p></div><div className="heroStat"><strong>24h</strong><span>traffic simulation</span><strong>5</strong><span>deployment cost options</span></div></section>
  <section className="panel"><div className="sectionHead"><div><span className="eyebrow">01 / WORKLOAD</span><h2>Describe your workload</h2></div><span className="muted">All prices use the fictional ABES Cloud rate card.</span></div>
   <div className="formGrid">
    <label>Workload name<input value={name} onChange={e=>setName(e.target.value)}/></label>
    <label>Number of users<input type="number" min="1" value={users} onChange={e=>setUsers(+e.target.value)}/></label>
    <label>Storage (GB)<input type="number" min="0" value={storage} onChange={e=>setStorage(+e.target.value)}/></label>
    <label>Monthly data-out (GB)<input type="number" min="0" value={out} onChange={e=>setOut(+e.target.value)}/></label>
    <label className="wide">Traffic template<select value={template} onChange={e=>chooseTemplate(e.target.value)}>{Object.keys(templates).map(t=><option key={t}>{t}</option>)}</select></label>
    <label className="check"><input type="checkbox" checked={os} onChange={e=>setOs(e.target.checked)}/> OS-level control is needed</label>
    <label className="check"><input type="checkbox" checked={campus} onChange={e=>setCampus(e.target.checked)}/> Data must stay on campus</label>
   </div>
   <div className="trafficTitle"><div><h3>24-hour traffic curve</h3><p>Requests per second for each hour. Edit any value.</p></div><button className="secondary" onClick={()=>setTraffic(templates[template])}>Reset template</button></div>
   <div className="trafficGrid">{traffic.map((v,i)=><label key={i}><span>{String(i).padStart(2,"0")}:00</span><input aria-label={`Requests at ${i}:00`} type="number" min="0" value={v} onChange={e=>setTraffic(old=>old.map((x,j)=>i===j?Math.max(0,+e.target.value):x))}/></label>)}</div>
   <div className="actions"><button onClick={calculate} disabled={busy}>{busy?"Working…":"Calculate recommendation & costs"}</button><button className="secondary" onClick={save} disabled={busy}>Save scenario</button></div>{message&&<p className="notice">{message}</p>}
  </section>
  {result&&<><section className="panel"><div className="sectionHead"><div><span className="eyebrow">02 / RECOMMENDATION</span><h2>Your cloud recommendation</h2></div></div><div className="recommendGrid"><article><span>Service model</span><h3>{result.recommendation.serviceModel}</h3><p>{result.recommendation.serviceReason}</p></article><article><span>Deployment model</span><h3>{result.recommendation.deploymentModel}</h3><p>{result.recommendation.deploymentReason}</p></article></div></section>
  <section className="panel"><div className="sectionHead"><div><span className="eyebrow">03 / MONTHLY COST</span><h2>Cost comparison</h2></div><span className="muted">30-day month · INR</span></div><div className="tableWrap"><table><thead><tr><th>Option</th><th>Compute</th><th>Storage</th><th>Transfer</th><th>Total / month</th></tr></thead><tbody>{result.breakdown.map((x:any)=><tr key={x.name}><td>{x.name}</td><td>{fmt(x.compute)}</td><td>{fmt(x.storage)}</td><td>{fmt(x.transfer)}</td><td className="total">{fmt(x.total)}</td></tr>)}</tbody></table></div><p className="footnote">On-premise amortises the one-time server cost over 36 months and adds monthly upkeep. SaaS is charged per user.</p></section>
  <section className="panel"><div className="sectionHead"><div><span className="eyebrow">04 / ELASTICITY</span><h2>24-hour scaling simulator</h2></div></div><div className="stats"><article><strong>{result.simulator.overProvisioningWastePct}%</strong><span>over-provisioning waste</span></article><article><strong>{fmt(result.simulator.moneySaved)}</strong><span>simulated saving vs peak fixed plan</span></article><article><strong>{result.simulator.slaBreachHours.length}</strong><span>SLA breach hours</span></article></div><div className="chart"><div className="chartLegend"><span><i className="dot blue"/> Instances needed</span><span><i className="dot orange"/> Delayed elastic capacity</span></div><div className="bars">{result.simulator.hours.map((h:number)=>{const max=Math.max(...result.simulator.needed,1);return <div className="barGroup" key={h}><div className="barPair"><div className="bar blue" title={`Hour ${h}: ${result.simulator.needed[h]} needed`} style={{height:`${Math.max(3,result.simulator.needed[h]/max*100)}%`}}/><div className="bar orange" title={`${result.simulator.scaled[h]} elastic`} style={{height:`${Math.max(3,result.simulator.scaled[h]/max*100)}%`}}/></div><small>{h}</small></div>})}</div></div><p className="footnote">Scale-up delay is one hour. Breach hours: {result.simulator.slaBreachHours.length?result.simulator.slaBreachHours.map((h:number)=>`${h}:00`).join(", "):"None"}.</p></section></>}
  <section className="panel"><div className="sectionHead"><div><span className="eyebrow">05 / SAVED WORK</span><h2>Saved scenarios</h2></div><button className="secondary" onClick={load}>Refresh</button></div>{scenarios.length===0?<p className="muted">No scenarios saved yet. Configure a workload and select “Save scenario”.</p>:<div className="scenarioList">{scenarios.map(s=><a href={`/scenario/${s.id}`} key={s.id}><span><b>{s.name}</b><small>{new Date(s.created_at).toLocaleString()}</small></span><span>Open scenario ↗</span></a>)}</div>}<p className="footnote">Scenario saving requires a Neon Postgres DATABASE_URL. Without it, estimation still works.</p></section>
  <footer>CloudWise · Fundamental Cloud Computing (25VA302) · Simulated rates, not a real cloud quote.</footer>
 </main>
}
