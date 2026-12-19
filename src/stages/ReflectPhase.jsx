import React,{useState} from 'react';
import confetti from 'canvas-confetti';
import { BgSymbols } from '../components/TopNav.jsx';
export default function ReflectPhase({xp,worldResults,onComplete}) {
 const [reflection,setReflection]=useState(''),[submitted,setSubmitted]=useState(false);
 const totalStars=worldResults.reduce((a,b)=>a+(b||0),0);
 const skills=['Understand the goal and list facts','Draw and label a diagram','Look for patterns and make a table','Work backwards in reverse order','Guess, check and improve','Solve a simpler related problem','Make an organised list of possibilities','Eliminate choices using clues','Estimate and verify the result','Choose and justify a suitable heuristic'];
 const submit=()=>{if(reflection.trim().length<12)return;setSubmitted(true);confetti({particleCount:130,spread:75,origin:{y:.65}});};
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card reflect-card">
  <div className="phase-band reflect-band"/><div className="eyebrow indigo">🏆 PHASE 5 · REFLECT & CELEBRATE</div><h2 className="phase-title">You strengthened your <span>reasoning toolkit!</span></h2>
  <div className="final-stats"><div><span>✨</span><b>{xp}</b><small>Total XP</small></div><div><span>★</span><b>{totalStars}/30</b><small>Stars earned</small></div><div><span>🏆</span><b>{worldResults.filter(x=>x!==null).length}/10</b><small>Worlds cleared</small></div></div>
  <h3 className="reflection-heading">Your problem-solving toolkit</h3><div className="strategy-toolkit">{skills.map((p,i)=><div key={p}><span>{i+1}</span>{p}</div>)}</div>
  <div className="reflection-form"><label htmlFor="reflection">Which heuristic helped you most? Explain when you would use it.</label><textarea id="reflection" value={reflection} onChange={e=>setReflection(e.target.value)} placeholder="I would draw a diagram when the problem describes a shape or route because..." rows={3}/><div className="reflection-bottom"><small>{reflection.trim().length}/12 minimum characters</small><button className="btn-primary" onClick={submit} disabled={reflection.trim().length<12||submitted}>➤ {submitted?'Reflection saved':'Submit reflection'}</button></div></div>
  {submitted&&<div className="feedback-panel correct"><span>🎉</span><div><b>Quest complete!</b><p>You can now select and combine strategies, choose, test and explain suitable heuristics for unfamiliar problems.</p></div></div>}
  <button className="btn-secondary restart-button" onClick={onComplete}>Back to the beginning</button>
 </div></section>;
}
