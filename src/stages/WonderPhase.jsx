import React,{useEffect} from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { narrate,stopNarration } from '../audio.js';
import { wonderNarration } from '../data/narration.js';
export default function WonderPhase({muted,onNext}) {
 useEffect(()=>{narrate(wonderNarration(),!muted);return ()=>stopNarration();},[muted]);
 return <section className="phase-shell"><BgSymbols/><div className="glass-card phase-card wonder-card">
  <div className="phase-band wonder-band"/><div className="eyebrow violet">🧭 PHASE 1 · WONDER & CURIOSITY</div>
  <h2 className="phase-title">Every problem gives you clues.<br/><span>Choose a heuristic to make progress.</span></h2>
  <div className="wonder-visual"><div className="festival-icon">🧩</div><div className="challenge-stat"><strong>₹480</strong><span>A reasoning challenge</span><div className="stat-divider"/><strong>One goal</strong><span>Choose a strategy, test it and explain your thinking.</span></div><div className="mini-facts"><div>🗺️ Draw a model</div><div>🔁 Work backwards</div><div>📊 Make a table</div></div></div>
  <p className="lead-copy">A heuristic is a practical strategy that helps you make progress when a problem is unfamiliar. It is not a fixed formula or a guarantee of success. Mathematicians choose, test and adapt heuristics to reveal useful information.</p>
  <div className="question-callout">❔ <span>How can a diagram reveal hidden information? When should we work backwards? How do we check if an answer is reasonable?</span></div>
  <button className="btn-primary" onClick={onNext}>Meet Nova and the challenge →</button>
 </div></section>;
}
