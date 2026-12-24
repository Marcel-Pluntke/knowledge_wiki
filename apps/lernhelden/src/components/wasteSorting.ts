export type Bin = 'rest' | 'yellow';
export type WasteCard = {id:string; name:string; picture:string; bin:Bin};
export const bins = {
  rest:{name:'Restmüll', color:'#25292f'},
  yellow:{name:'Gelbe Tonne', color:'#ffd43b'},
} as const;
export const cards: WasteCard[] = [
  {id:'tissue',name:'Dreckiges Taschentuch',picture:'🤧',bin:'rest'},
  {id:'diaper',name:'Windel',picture:'🩲',bin:'rest'},
  {id:'sock',name:'Kaputte Socke',picture:'🧦',bin:'rest'},
  {id:'bandage',name:'Altes Pflaster',picture:'🩹',bin:'rest'},
  {id:'sponge',name:'Dreckiger Schwamm',picture:'🧽',bin:'rest'},
  {id:'ceramic',name:'Kaputter Porzellanteller',picture:'🍽️',bin:'rest'},
  {id:'swab',name:'Benutztes Wattestäbchen',picture:'🧼',bin:'rest'},
  {id:'candle',name:'Kerzenrest',picture:'🕯️',bin:'rest'},
  {id:'can',name:'Leere Konservendose',picture:'🥫',bin:'yellow'},
  {id:'carton',name:'Leerer Saftkarton',picture:'🧃',bin:'yellow'},
  {id:'shampoo',name:'Leere Shampooflasche',picture:'🧴',bin:'yellow'},
  {id:'bag',name:'Leere Plastiktüte',picture:'🛍️',bin:'yellow'},
  {id:'cup',name:'Leerer Joghurtbecher',picture:'🥛',bin:'yellow'},
  {id:'toothbrush',name:'Alte Zahnbürste',picture:'🪥',bin:'yellow'},
  {id:'wrapper',name:'Leeres Bonbonpapier',picture:'🍬',bin:'yellow'},
  {id:'tube',name:'Leere Zahnpastatube',picture:'🪥',bin:'yellow'},
  {id:'bottle',name:'Leere Spülmittelflasche',picture:'🧴',bin:'yellow'},
  {id:'tub',name:'Leere Margarinedose',picture:'🧈',bin:'yellow'},
];
function shuffle<T>(values:readonly T[],random:()=>number):T[]{
  const copy=[...values];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}
export function makeRound(random=Math.random):WasteCard[]{
  return shuffle([...shuffle(cards.filter(c=>c.bin==='rest'),random).slice(0,5),...shuffle(cards.filter(c=>c.bin==='yellow'),random).slice(0,5)],random);
}
export function swipeChoice(dx:number,dy:number):Bin|null{
  return Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)?(dx<0?'rest':'yellow'):null;
}
