import React,{useEffect} from 'react';
import { BgSymbols } from '../components/TopNav.jsx';
import { PrimaryButton } from '../components/Primitives.jsx';
import { narrate,stopNarration } from '../audio.js';
import { introNarration } from '../data/narration.js';
export default function IntroPhase({muted,onBegin}) {
 useEffect(()=>{narrate(introNarration(),!muted);return ()=>stopNarration();},[muted]);
 return <div className="intro-screen"><BgSymbols/><div className="intro-content">
  <div className="grade-pill">🧠 MATHEMATICAL REASONING · GRADE 8</div>
  <h1 className="hero-title"><span>Heuristics</span><br/>Mathematical Reasoning</h1>
  <div className="mascot-row"><div className="mascot">🧭</div><div className="speech-bubble">Ready to think like a problem solver?</div></div>
  <p className="hero-copy">Join Nova on a reasoning mission. Learn how to choose and apply useful mathematical strategies, test ideas and explain why a solution makes sense.</p>
  <div className="journey-card"><div className="journey-heading">YOUR LEARNING JOURNEY</div><div className="journey-flow">
   <div><span>🔍</span><b>Wonder</b><small>Ask & notice</small></div><i>→</i><div><span>📖</span><b>Story</b><small>Follow Nova</small></div><i>→</i><div><span>🧪</span><b>Lab</b><small>Test strategies</small></div><i>→</i><div><span>🎮</span><b>Practice</b><small>10 worlds</small></div><i>→</i><div><span>🏆</span><b>Reflect</b><small>Celebrate</small></div>
  </div></div>
  <PrimaryButton onClick={onBegin}>🚀 Begin Your Quest!</PrimaryButton>
  <div className="feature-row"><div><span>🧠</span><b>10 Heuristics</b><small>Flexible strategies</small></div><div><span>🧩</span><b>Strategy Lab</b><small>Explore heuristics</small></div><div><span>🏆</span><b>100 Challenges</b><small>10 themed worlds</small></div></div>
 </div></div>;
}
