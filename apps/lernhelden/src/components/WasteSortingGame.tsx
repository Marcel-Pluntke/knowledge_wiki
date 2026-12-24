import {useEffect,useRef,useState} from 'react';
import type {ReactNode} from 'react';
import {bins,makeRound,swipeChoice} from './wasteSorting';
import type {Bin,WasteCard} from './wasteSorting';
import './WasteSortingGame.css';

function BinPicture({bin}:{bin:Bin}){
  const color=bins[bin].color;
  return <svg viewBox="0 0 100 130" aria-hidden="true" className="waste-bin-svg">
    <rect x="17" y="13" width="66" height="10" rx="4" fill="#17252d"/>
    <path d="M22 30h56l-7 81H29z" fill={color} stroke="#17252d" strokeWidth="3" strokeLinejoin="round"/>
    <rect x="13" y="22" width="74" height="13" rx="5" fill={color} stroke="#17252d" strokeWidth="3"/>
    <path d="M33 42v22M67 42v22" stroke={bin==='yellow'?'#ffed97':'#59616d'} strokeWidth="3" strokeLinecap="round"/>
    {bin==='rest'?<g>
      <rect x="28" y="58" width="44" height="37" rx="7" fill="#35ce76"/>
      <circle cx="41" cy="66" r="3.5" fill="#17382a"/>
      <path d="M41 72v10m0-7 9 2 4-6m-13 11-5 8m5-8 6 8M53 80h11l-2 10h-7zM52 78h13" fill="none" stroke="#17382a" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round"/>
    </g>:<><circle cx="50" cy="77" r="20" fill="#fff5b9"/><text x="50" y="85" fill="#373215" fontSize="27" textAnchor="middle">♻</text></>}
    <circle cx="31" cy="115" r="9" fill="#192128"/><circle cx="69" cy="115" r="9" fill="#192128"/>
  </svg>
}

function WasteIllustration({card}:{card:WasteCard}){
  const line={stroke:'#203b37',strokeWidth:3,strokeLinejoin:'round' as const,strokeLinecap:'round' as const};
  const art:Record<string,ReactNode>={
    tissue:<><path {...line} fill="#f3f5ff" d="M25 29 47 17 70 29 107 23 119 58 99 82 110 107 73 113 48 101 21 112 13 74 28 55Z"/><path {...line} fill="none" stroke="#a2adbc" d="m25 29 38 24 44-30M63 53 48 101M63 53 99 82M28 55 73 113"/><path fill="#d2dfb6" d="M42 60q11-8 22 2t-1 18q-15 9-21-5Z"/></>,
    diaper:<><path {...line} fill="#e9f4ff" d="M20 24h100v30l-21 7-6 44q-23 13-46 0l-6-44-21-7Z"/><path {...line} fill="#b5d8ff" d="M20 29h100v15H20z"/><path {...line} fill="none" d="M41 61q29 18 58 0"/></>,
    cup:<><path {...line} fill="#fafcff" d="M32 36h76l-14 80H46Z"/><ellipse {...line} cx="70" cy="36" rx="38" ry="12" fill="#b9c9d0"/><path {...line} fill="#ffb5ce" d="M39 64h62l-4 24H43Z"/><path fill="#e45078" d="M70 65q-15-8-17 4-3 10 17 18 20-8 17-18-2-12-17-4Z"/></>,
    bag:<><path {...line} fill="#c1d9ff" d="M20 18h25v29h50V18h25v39l-10 62H30L20 57Z"/><path {...line} fill="none" stroke="#91abd2" d="m45 47 5 56m45-56-5 56"/></>,
    fork:<><path {...line} fill="#efb6dd" d="M58 14h6v32h5V14h6v32h5V14h6v40q0 12-10 19v43q0 9-8 9t-8-9V73q-10-7-10-19V14h6v32h2Z"/></>,
    'plastic-pot':<><path {...line} fill="#96a9b5" d="M25 37h90l-16 78H41Z"/><ellipse {...line} cx="70" cy="37" rx="45" ry="13" fill="#647680"/><path {...line} fill="none" d="m48 64 7 32m37-32-7 32"/></>,
    ceramic:<><circle {...line} cx="70" cy="70" r="52" fill="#fff8e6"/><circle cx="70" cy="70" r="33" stroke="#8ab6db" strokeWidth="5" fill="none"/><path {...line} fill="none" d="m50 21 17 28-14 15 24 21-8 38m8-38 27-9"/></>,
  };
  return art[card.id]?<svg className="waste-object-svg" role="img" aria-label={card.name} viewBox="0 0 140 140">{art[card.id]}</svg>:<span className="waste-object" role="img" aria-label={card.name}>{card.picture}</span>;
}

export function WasteSortingGame(){
  const [round,setRound]=useState<WasteCard[]>(()=>makeRound());
  const [index,setIndex]=useState(0);
  const [stars,setStars]=useState(0);
  const [feedback,setFeedback]=useState<'right'|'retry'|null>(null);
  const [offset,setOffset]=useState(0);
  const pointer=useRef<{id:number;x:number;y:number}|null>(null);
  const locked=useRef(false);
  const missed=useRef(false);
  const timer=useRef<number|null>(null);
  const current=round[index];
  const clearTimer=()=>{if(timer.current!==null){window.clearTimeout(timer.current);timer.current=null;}};
  useEffect(()=>()=>{if(timer.current!==null)window.clearTimeout(timer.current);},[]);
  const start=()=>{
    clearTimer();locked.current=false;missed.current=false;pointer.current=null;
    setRound(makeRound());setIndex(0);setStars(0);setFeedback(null);setOffset(0);
  };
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
    if(!current)return;
    const key=(event:KeyboardEvent)=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();choose(event.key==='ArrowLeft'?'rest':'yellow');}};
    window.addEventListener('keydown',key);return()=>window.removeEventListener('keydown',key);
  });
  const button=(bin:Bin,direction:'left'|'right')=><button type="button" className={`waste-bin waste-bin--${bin}`} disabled={feedback==='right'} onClick={()=>choose(bin)} aria-label={`${direction==='left'?'Links':'Rechts'}: ${bins[bin].name}`}><BinPicture bin={bin}/><strong>{bins[bin].name}</strong><span aria-hidden="true">{direction==='left'?'◀':'▶'}</span></button>;
  return <section className="waste-game" aria-label="Müllhelden">
    <header className="waste-top"><button className="waste-small" onClick={()=>{location.hash='/home';}}>⌂ Start</button><h1>♻ Müllhelden</h1><span/></header>
    {!current?<div className="waste-finish"><div aria-hidden="true" className="waste-celebrate">🏆</div><h2>Super, Müllheld!</h2><p>Du hast alle {round.length} Dinge richtig sortiert.</p><p>⭐ {stars} gleich beim ersten Versuch!</p><button className="waste-primary" onClick={start}>Nochmal spielen</button></div>
    :<div className="waste-play">
      <div className="waste-progress"><span>{index+1} / {round.length}</span><progress aria-label="Fortschritt" value={index} max={round.length}/><span>⭐ {stars}</span></div>
      <p className="waste-prompt">Wohin gehört das?</p>
      <div className={`waste-card ${feedback==='right'?'waste-card-correct':''}`} style={{transform:`translateX(${Math.max(-110,Math.min(110,offset))}px) rotate(${Math.max(-12,Math.min(12,offset/10))}deg)`}}
        onPointerDown={event=>{if(locked.current||!event.isPrimary||event.button!==0)return;pointer.current={id:event.pointerId,x:event.clientX,y:event.clientY};event.currentTarget.setPointerCapture?.(event.pointerId);}}
        onPointerMove={event=>{if(pointer.current?.id===event.pointerId)setOffset(event.clientX-pointer.current.x);}}
        onPointerUp={event=>{const origin=pointer.current;if(!origin||origin.id!==event.pointerId)return;pointer.current=null;const bin=swipeChoice(event.clientX-origin.x,event.clientY-origin.y);setOffset(0);if(bin)choose(bin);}}
        onPointerCancel={()=>{pointer.current=null;setOffset(0);}} onLostPointerCapture={()=>{pointer.current=null;setOffset(0);}}>
        <WasteIllustration card={current}/><strong>{current.name}</strong>
      </div>
      <div className={`waste-feedback ${feedback??''}`} role="status" aria-live="polite">{feedback==='right'?'✓ Richtig!':feedback==='retry'?'↻ Probier die andere Tonne!':'👈 Wischen oder antippen 👉'}</div>
      <div className="waste-targets">{button('rest','left')}{button('yellow','right')}</div>
    </div>}
    <details className="waste-source"><summary>Für Eltern</summary>Sortiert nach den Leipziger Regeln der <a href="https://stadtreinigung-leipzig.de/wir-fuer-eine-schoene-stadt/wir-sind-fuer-sie-da/sortierhilfe" target="_blank" rel="noreferrer">Stadtreinigung</a>. Die Gelbe Tonne PLUS nimmt auch kleine Kunststoff- und Metallgegenstände auf. Biomüll, Batterien, Elektrogeräte, Glas und Papier kommen in diesen Spielrunden nicht vor.</details>
  </section>;
}
