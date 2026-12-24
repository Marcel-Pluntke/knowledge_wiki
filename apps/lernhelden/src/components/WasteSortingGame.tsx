import {useEffect,useRef,useState} from 'react';
import {bins,makeRound,swipeChoice,photoCredits,cards} from './wasteSorting';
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

function WastePhoto({card}:{card:WasteCard}){
  return <img className="waste-photo" src={card.photo} alt={card.name} draggable={false}/>;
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
  useEffect(()=>{
    // Preload the small, bundled photos so each next card appears without delay.
    for(const card of cards){const image=new Image();image.src=card.photo;}
    return()=>{if(timer.current!==null)window.clearTimeout(timer.current);};
  },[]);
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
        <WastePhoto card={current}/><strong>{current.name}</strong>
      </div>
      <div className={`waste-feedback ${feedback??''}`} role="status" aria-live="polite">{feedback==='right'?<><span aria-hidden="true" className="waste-result-icon">✓</span> Richtig!</>:feedback==='retry'?<><span aria-hidden="true" className="waste-result-icon">↻</span> Probier die andere Tonne!</>:'👈 Wischen oder antippen 👉'}</div>
      <div className="waste-targets">{button('rest','left')}{button('yellow','right')}</div>
    </div>}
    <details className="waste-source"><summary>Für Eltern</summary>Sortiert nach den Leipziger Regeln der <a href="https://stadtreinigung-leipzig.de/wir-fuer-eine-schoene-stadt/wir-sind-fuer-sie-da/sortierhilfe" target="_blank" rel="noreferrer">Stadtreinigung</a>. Die Gelbe Tonne PLUS nimmt auch kleine Kunststoff- und Metallgegenstände auf. Biomüll, Batterien, Elektrogeräte, Glas und Papier kommen in diesen Spielrunden nicht vor.<h3>Bildnachweise</h3><p>Echte Fotos von Wikimedia Commons; die jeweilige freie Lizenz gilt auch für die verkleinerten bzw. zugeschnittenen Bilddateien.</p><ul className="waste-credits">{photoCredits.map(credit=><li key={credit.id}><a href={credit.source} target="_blank" rel="noreferrer">{credit.title}</a> · {credit.artist} · <a href={credit.licenseUrl} target="_blank" rel="noreferrer">{credit.license}</a> · {credit.changes}</li>)}</ul></details>
  </section>;
}
