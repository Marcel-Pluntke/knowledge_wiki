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
    sock:<><path {...line} fill="#e36b77" d="M37 18h42v61l30 9q20 7 11 25-6 10-29 10H47q-17-1-17-22V18z"/><path {...line} fill="#ffb5a8" d="M31 18h48v19H31Z"/><path {...line} fill="#fffdf3" d="m46 65 8-7 11 6-5 11 4 9-12 5-11-8Z"/><path d="M91 96h26" stroke="#af424f" strokeWidth="5" strokeLinecap="round"/></>,
    bandage:<><g transform="rotate(-27 70 70)"><rect {...line} x="10" y="46" width="120" height="48" rx="22" fill="#eac59c"/><rect {...line} x="49" y="51" width="42" height="38" rx="5" fill="#fff1d3"/><g fill="#a87e54"><circle cx="23" cy="61" r="2"/><circle cx="36" cy="61" r="2"/><circle cx="23" cy="79" r="2"/><circle cx="36" cy="79" r="2"/><circle cx="104" cy="61" r="2"/><circle cx="117" cy="61" r="2"/><circle cx="104" cy="79" r="2"/><circle cx="117" cy="79" r="2"/></g><path fill="#ad6663" d="M65 64q14-7 17 2 3 12-10 13-12 0-7-15Z"/></g></>,
    sponge:<><path {...line} fill="#69a65f" d="M18 45h104v63H18Z"/><rect {...line} x="14" y="29" width="112" height="62" rx="13" fill="#f3cf52"/><g fill="#b9a043"><circle cx="31" cy="50" r="4"/><circle cx="45" cy="72" r="5"/><circle cx="70" cy="45" r="4"/><circle cx="101" cy="53" r="5"/><circle cx="96" cy="75" r="4"/></g><path fill="#9c7d42" d="M50 42q11-10 22 2 18 2 16 15-2 12-18 7-14-2-20-24Z"/></>,
    swab:<><g transform="rotate(-36 70 70)"><rect {...line} x="26" y="65" width="88" height="10" rx="5" fill="#bcdff9"/><rect {...line} x="9" y="56" width="30" height="28" rx="14" fill="#f8f6e8"/><rect {...line} x="101" y="56" width="30" height="28" rx="14" fill="#f8f6e8"/><path fill="#c99962" d="M9 67q3-11 13-10l5 8-5 12q-10 2-13-10Z"/></g></>,
    candle:<><rect {...line} x="39" y="67" width="62" height="53" rx="8" fill="#f7e1a7"/><ellipse {...line} cx="70" cy="67" rx="31" ry="12" fill="#fff1cd"/><path {...line} fill="none" stroke="#423e38" d="m70 66 1-13"/><path {...line} fill="#f7e1a7" d="M39 78q10 3 12 16l7-1 6-13"/></>,
    can:<><rect {...line} x="35" y="25" width="70" height="92" rx="13" fill="#d0dce1"/><ellipse {...line} cx="70" cy="26" rx="35" ry="12" fill="#748892"/><path {...line} fill="#dc564e" d="M35 48h70v48H35Z"/><circle cx="70" cy="72" r="14" fill="#f9aa51"/><path {...line} d="M34 110h72" fill="none"/><path d="M44 38v8" stroke="#f8ffff" strokeWidth="4" strokeLinecap="round"/></>,
    carton:<><path {...line} fill="#faab51" d="M42 25h56l11 18v76H31V43Z"/><path {...line} fill="#fff4d6" d="M31 43h78l-11-18H42Z"/><rect {...line} x="49" y="9" width="17" height="15" rx="4" fill="#faf8ef"/><rect x="39" y="54" width="62" height="49" rx="5" fill="#fbf4d0"/><circle cx="70" cy="79" r="19" fill="#ee882d"/><path fill="#54954e" d="M70 63q12-19 24-11-5 12-24 11Z"/></>,
    shampoo:<><path {...line} fill="#bba7f4" d="M45 37q-8 9-8 24v45q0 12 12 12h42q12 0 12-12V61q0-15-8-24Z"/><rect {...line} x="50" y="18" width="40" height="19" rx="5" fill="#754dc1"/><rect x="46" y="64" width="48" height="32" rx="9" fill="#fff6ff"/><path fill="#754dc1" d="M70 69q-12 13-12 17a12 12 0 0 0 24 0q0-4-12-17Z"/></>,
    toothbrush:<><g transform="rotate(32 70 70)"><path {...line} fill="#31aeb8" d="M63 40h14v72q0 12-7 12t-7-12Z"/><rect {...line} x="60" y="15" width="20" height="38" rx="7" fill="#63c7c7"/><g stroke="#3b707b" strokeWidth="3" strokeLinecap="round"><path d="M60 19H47m13 7H45m15 7H48m12 7H44m16 7H47"/></g></g></>,
    wrapper:<><path {...line} fill="#d889d8" d="M11 45 38 55 47 44 94 44 103 55 129 45 120 70 129 95 103 85 94 96 47 96 38 85 11 95 20 70Z"/><path {...line} fill="#f2bc78" d="M48 44h45v52H48Z"/><path {...line} fill="none" stroke="#925cad" d="m21 57 17 13-17 13m97-26-16 13 16 13"/></>,
    tube:<><g transform="rotate(-20 70 70)"><path {...line} fill="#fff" d="M36 19h68L90 99H50Z"/><path {...line} fill="#92d7b4" d="M39 32h62l-8 36H47Z"/><path {...line} fill="#287755" d="M50 99h40v19H50Z"/><path stroke="#287755" strokeWidth="4" fill="none" strokeLinecap="round" d="m56 44 28 11M52 84l35-8"/></g></>,
    bottle:<><path {...line} fill="#76d5e0" d="M51 33h38l12 22v52q0 12-13 12H52q-13 0-13-12V55Z"/><rect {...line} x="55" y="13" width="30" height="20" rx="4" fill="#2a85a9"/><rect x="45" y="69" width="50" height="31" rx="8" fill="#f8fdff"/><g fill="#58bfcf"><circle cx="62" cy="83" r="8"/><circle cx="78" cy="77" r="5"/><circle cx="82" cy="90" r="6"/></g></>,
    tub:<><path {...line} fill="#ffe38b" d="M23 51h94l-9 58H32Z"/><ellipse {...line} cx="70" cy="51" rx="47" ry="17" fill="#a68c44"/><path {...line} fill="#f8d35e" d="M31 75h78l-3 15H34Z"/><rect {...line} x="24" y="19" width="91" height="11" rx="5" fill="#fce8a6"/></>,
    tissue:<><path {...line} fill="#f3f5ff" d="M25 29 47 17 70 29 107 23 119 58 99 82 110 107 73 113 48 101 21 112 13 74 28 55Z"/><path {...line} fill="none" stroke="#a2adbc" d="m25 29 38 24 44-30M63 53 48 101M63 53 99 82M28 55 73 113"/><path fill="#d2dfb6" d="M42 60q11-8 22 2t-1 18q-15 9-21-5Z"/></>,
    diaper:<><path {...line} fill="#e9f4ff" d="M20 24h100v30l-21 7-6 44q-23 13-46 0l-6-44-21-7Z"/><path {...line} fill="#b5d8ff" d="M20 29h100v15H20z"/><path {...line} fill="none" d="M41 61q29 18 58 0"/></>,
    cup:<><path {...line} fill="#fafcff" d="M32 36h76l-14 80H46Z"/><ellipse {...line} cx="70" cy="36" rx="38" ry="12" fill="#b9c9d0"/><path {...line} fill="#ffb5ce" d="M39 64h62l-4 24H43Z"/><path fill="#e45078" d="M70 65q-15-8-17 4-3 10 17 18 20-8 17-18-2-12-17-4Z"/></>,
    bag:<><path {...line} fill="#c1d9ff" d="M20 18h25v29h50V18h25v39l-10 62H30L20 57Z"/><path {...line} fill="none" stroke="#91abd2" d="m45 47 5 56m45-56-5 56"/></>,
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
    timer.current=window.setTimeout(()=>{timer.current=null;missed.current=false;locked.current=false;setFeedback(null);setIndex(value=>value+1);},1100);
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
      <div className={`waste-feedback ${feedback??''}`} role="status" aria-live="polite">{feedback==='right'?<><span aria-hidden="true" className="waste-result-icon">✓</span> Richtig!</>:feedback==='retry'?<><span aria-hidden="true" className="waste-result-icon">↻</span> Probier die andere Tonne!</>:'👈 Wischen oder antippen 👉'}</div>
      <div className="waste-targets">{button('rest','left')}{button('yellow','right')}</div>
    </div>}
    <details className="waste-source"><summary>Für Eltern</summary>Sortiert nach den Leipziger Regeln der <a href="https://stadtreinigung-leipzig.de/wir-fuer-eine-schoene-stadt/wir-sind-fuer-sie-da/sortierhilfe" target="_blank" rel="noreferrer">Stadtreinigung</a>. Die Gelbe Tonne PLUS nimmt auch kleine Kunststoff- und Metallgegenstände auf. Biomüll, Batterien, Elektrogeräte, Glas und Papier kommen in diesen Spielrunden nicht vor.</details>
  </section>;
}
