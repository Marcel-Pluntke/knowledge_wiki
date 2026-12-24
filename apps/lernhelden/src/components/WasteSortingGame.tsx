import {useEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import {bins,modes,makeRound,swipeChoice} from './wasteSorting';
import type {Bin,WasteCard} from './wasteSorting';
import './WasteSortingGame.css';

function BinPicture({bin}:{bin:Bin}){
  const color=bins[bin].color;
  return <svg viewBox="0 0 100 130" aria-hidden="true" className="waste-bin-svg">
    <rect x="17" y="13" width="66" height="10" rx="4" fill="#17252d"/>
    <path d="M22 30h56l-7 81H29z" fill={color} stroke="#17252d" strokeWidth="3" strokeLinejoin="round"/>
    <rect x="13" y="22" width="74" height="13" rx="5" fill={color} stroke="#17252d" strokeWidth="3"/>
    <path d="M33 42v22M67 42v22" stroke={bin==='yellow'?'#ffed97':'#59616d'} strokeWidth="3" strokeLinecap="round"/>
    <circle cx="50" cy="77" r="20" fill={bin==='bio'?'#6cdb82':bin==='yellow'?'#fff5b9':'#69717e'}/>
    {bin==='bio'?<><path d="M50 86Q30 77 40 63Q54 62 57 74Q59 62 71 60Q74 78 50 86Z" fill="#155b35"/><path d="m50 86 5-12" stroke="#155b35" strokeWidth="3" strokeLinecap="round"/></>:bin==='yellow'?<text x="50" y="85" fill="#373215" fontSize="27" textAnchor="middle">♻</text>:<path d="M43 69l14 14m0-14L43 83" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>}
    <circle cx="31" cy="115" r="9" fill="#192128"/><circle cx="69" cy="115" r="9" fill="#192128"/>
  </svg>
}

function WasteIllustration({card}:{card:WasteCard}){
  const line={stroke:'#203b37',strokeWidth:3,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
  const art:Record<string,ReactNode>={
    tissue:<><path {...line} fill="#f3f5ff" d="M25 29 47 17 70 29 107 23 119 58 99 82 110 107 73 113 48 101 21 112 13 74 28 55Z"/><path {...line} fill="none" stroke="#a2adbc" d="m25 29 38 24 44-30M63 53 48 101M63 53 99 82M28 55 73 113"/><path fill="#d2dfb6" d="M42 60q11-8 22 2t-1 18q-15 9-21-5Z"/></>,
    diaper:<><path {...line} fill="#e9f4ff" d="M20 24h100v30l-21 7-6 44q-23 13-46 0l-6-44-21-7Z"/><path {...line} fill="#b5d8ff" d="M20 29h100v15H20z"/><path {...line} fill="none" d="M41 61q29 18 58 0"/></>,
    banana:<><path {...line} fill="#f4d447" d="M68 20h15l-5 36Q95 76 121 83q-24 13-49-9-5 31-20 45-7-28 7-47Q30 99 9 80q31-13 48-36Z"/><path {...line} fill="none" stroke="#9b7934" d="M77 56 60 72M57 44l11-24"/></>,
    apple:<><path {...line} fill="#fbf4cc" d="M29 23Q44 13 70 24q26-11 41-1 18 12 4 25-35-9-25 23 7 11 25 15 14 13-4 25-21 9-41-1-20 10-41 1-18-12-4-25 18-4 25-15 10-32-25-23-14-13 4-25Z"/><path {...line} fill="#cf403b" d="M29 23Q44 13 70 24q26-11 41-1 15 11 5 18-46-9-92 0-10-7 5-18Zm0 88q-15-9-5-17 46 8 92 0 10 8-5 17-21 9-41-1-20 10-41 1Z"/><path {...line} d="M70 24 76 9" fill="none"/><ellipse cx="70" cy="69" rx="4" ry="8" fill="#604432"/></>,
    orange:<><path {...line} fill="#f39a26" d="M21 43Q57 5 105 27q24 11 18 43-7 29-34 34L75 83q22-4 26-19 4-16-16-19-30-8-43 21Z"/><path {...line} fill="#ffe0a6" d="M42 66Q55 40 85 45q20 3 16 19-4 15-26 19l-9-16q15-1 16-6-12-6-25 15Z"/></>,
    egg:<><path {...line} fill="#fff6dc" d="M16 62 32 69 44 59 54 72 69 64 68 90Q62 122 42 122 21 120 16 90Z"/><path {...line} fill="#fff6dc" d="M75 58Q80 13 100 9q20 4 25 49l-14-7-11 11-11-11Z"/><path {...line} fill="#e9d8b8" d="m16 62 16 7 12-10 10 13 15-8-10 18H27Z"/></>,
    cup:<><path {...line} fill="#fafcff" d="M32 36h76l-14 80H46Z"/><ellipse {...line} cx="70" cy="36" rx="38" ry="12" fill="#b9c9d0"/><path {...line} fill="#ffb5ce" d="M39 64h62l-4 24H43Z"/><path fill="#e45078" d="M70 65q-15-8-17 4-3 10 17 18 20-8 17-18-2-12-17-4Z"/></>,
    bag:<><path {...line} fill="#c1d9ff" d="M20 18h25v29h50V18h25v39l-10 62H30L20 57Z"/><path {...line} fill="none" stroke="#91abd2" d="m45 47 5 56m45-56-5 56"/></>,
    fork:<><path {...line} fill="#efb6dd" d="M58 14h6v32h5V14h6v32h5V14h6v40q0 12-10 19v43q0 9-8 9t-8-9V73q-10-7-10-19V14h6v32h2Z"/></>,
    'plastic-pot':<><path {...line} fill="#96a9b5" d="M25 37h90l-16 78H41Z"/><ellipse {...line} cx="70" cy="37" rx="45" ry="13" fill="#647680"/><path {...line} fill="none" d="m48 64 7 32m37-32-7 32"/></>,
    ceramic:<><circle {...line} cx="70" cy="70" r="52" fill="#fff8e6"/><circle cx="70" cy="70" r="33" stroke="#8ab6db" strokeWidth="5" fill="none"/><path {...line} fill="none" d="m50 21 17 28-14 15 24 21-8 38m8-38 27-9"/></>,
  };
  return art[card.id]?<svg className="waste-object-svg" role="img" aria-label={card.name} viewBox="0 0 140 140">{art[card.id]}</svg>:<span className="waste-object" role="img" aria-label={card.name}>{card.picture}</span>;
}

export function WasteSortingGame(){
  const [mode,setMode]=useState<number|null>(null);
  const [round,setRound]=useState<WasteCard[]>([]);
  const [index,setIndex]=useState(0);
  const [stars,setStars]=useState(0);
  const [feedback,setFeedback]=useState<'right'|'retry'|null>(null);
  const [offset,setOffset]=useState(0);
  const pointer=useRef<{id:number;x:number;y:number}|null>(null);
  const locked=useRef(false);
  const missed=useRef(false);
  const timer=useRef<number|null>(null);
  const selectedMode=mode===null?null:modes[mode];
  const current=round[index];
  const clearTimer=()=>{if(timer.current!==null){window.clearTimeout(timer.current);timer.current=null;}};
  useEffect(()=>()=>{if(timer.current!==null)window.clearTimeout(timer.current);},[]);
  const start=(next:number)=>{
    clearTimer();locked.current=false;missed.current=false;pointer.current=null;
    const pair=modes[next];setMode(next);setRound(makeRound(pair.left,pair.right));setIndex(0);setStars(0);setFeedback(null);setOffset(0);
  };
  const menu=()=>{clearTimer();locked.current=false;pointer.current=null;setMode(null);setOffset(0);setFeedback(null);};
  const choose=(bin:Bin)=>{
    if(!current||locked.current)return;
    pointer.current=null;setOffset(0);
    if(bin!==current.bin){missed.current=true;setFeedback('retry');return;}
    locked.current=true;
    if(!missed.current)setStars(value=>value+1);
    setFeedback('right');
    timer.current=window.setTimeout(()=>{timer.current=null;missed.current=false;locked.current=false;setFeedback(null);setIndex(value=>value+1);},850);
  };
  useEffect(()=>{
    if(!selectedMode||!current)return;
    const key=(event:KeyboardEvent)=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();choose(event.key==='ArrowLeft'?selectedMode.left:selectedMode.right);}};
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
  });
  const button=(bin:Bin,direction:'left'|'right')=><button type="button" className={`waste-bin waste-bin--${bin}`} disabled={feedback==='right'} onClick={()=>choose(bin)} aria-label={`${direction==='left'?'Links':'Rechts'}: ${bins[bin].name}`}><BinPicture bin={bin}/><strong>{bins[bin].name}</strong><span aria-hidden="true">{direction==='left'?'◀':'▶'}</span></button>;
  return <section className="waste-game" aria-label="Müllhelden">
    <header className="waste-top"><button className="waste-small" onClick={()=>{location.hash='/home';}}>⌂ Start</button><h1>♻ Müllhelden</h1>{mode!==null?<button className="waste-small" onClick={menu}>Tonnen</button>:<span/>}</header>
    {selectedMode===null?<div className="waste-menu"><h2>Welche Tonnen möchtest du üben?</h2><p>Wische den Müll in die richtige Tonne!</p>{modes.map((pair,i)=><button className="waste-mode" key={pair.id} onClick={()=>start(i)}><BinPicture bin={pair.left}/><span>{pair.label}<small>Jetzt spielen ▶</small></span><BinPicture bin={pair.right}/></button>)}</div>
    :!current?<div className="waste-finish"><div aria-hidden="true" className="waste-celebrate">🏆</div><h2>Super, Müllheld!</h2><p>Du hast alle {round.length} Dinge richtig sortiert.</p><p>⭐ {stars} gleich beim ersten Versuch!</p><button className="waste-primary" onClick={()=>start(mode!)}>Nochmal spielen</button><button className="waste-small" onClick={menu}>Andere Tonnen</button></div>
    :<div className="waste-play">
      <div className="waste-progress"><span>{index+1} / {round.length}</span><progress aria-label="Fortschritt" value={index} max={round.length}/><span>⭐ {stars}</span></div>
      <p className="waste-prompt">Wohin gehört das?</p>
      <div className={`waste-card ${feedback==='right'?'waste-card-correct':''}`} style={{transform:`translateX(${Math.max(-110,Math.min(110,offset))}px) rotate(${Math.max(-12,Math.min(12,offset/10))}deg)`}}
        onPointerDown={event=>{if(locked.current||!event.isPrimary||event.button!==0)return;pointer.current={id:event.pointerId,x:event.clientX,y:event.clientY};event.currentTarget.setPointerCapture?.(event.pointerId);}}
        onPointerMove={event=>{if(pointer.current?.id===event.pointerId)setOffset(event.clientX-pointer.current.x);}}
        onPointerUp={event=>{const origin=pointer.current;if(!origin||origin.id!==event.pointerId)return;pointer.current=null;const bin=swipeChoice(event.clientX-origin.x,event.clientY-origin.y,selectedMode.left,selectedMode.right);setOffset(0);if(bin)choose(bin);}}
        onPointerCancel={()=>{pointer.current=null;setOffset(0);}} onLostPointerCapture={()=>{pointer.current=null;setOffset(0);}}>
        <WasteIllustration card={current}/><strong>{current.name}</strong>
      </div>
      <div className={`waste-feedback ${feedback??''}`} role="status" aria-live="polite">{feedback==='right'?'✓ Richtig!':feedback==='retry'?'↻ Probier die andere Tonne!':'👈 Wischen oder antippen 👉'}</div>
      <div className="waste-targets">{button(selectedMode.left,'left')}{button(selectedMode.right,'right')}</div>
    </div>}
    <details className="waste-source"><summary>Für Eltern</summary>Sortiert nach den Leipziger Regeln der <a href="https://stadtreinigung-leipzig.de/wir-fuer-eine-schoene-stadt/wir-sind-fuer-sie-da/sortierhilfe" target="_blank" rel="noreferrer">Stadtreinigung</a>. Die Gelbe Tonne PLUS nimmt auch kleine Kunststoff- und Metallgegenstände auf. Keine Batterien, Elektrogeräte, Glas oder Papier in diesen Spielrunden.</details>
  </section>;
}
