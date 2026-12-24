export type Bin = 'rest' | 'yellow';
export type WasteCard = {id:string; name:string; picture:string; bin:Bin};
export const bins = {
  rest:{name:'Restmüll', color:'#25292f'},
  yellow:{name:'Gelbe Tonne', color:'#ffd43b'},
} as const;
export const cards: WasteCard[] = [
  {id:'tissue',name:'Benutztes Taschentuch',picture:'🤧',bin:'rest'},
  {id:'diaper',name:'Windel',picture:'🩲',bin:'rest'},
  {id:'sock',name:'Kaputte Socke',picture:'🧦',bin:'rest'},
  {id:'bandage',name:'Benutztes Pflaster',picture:'🩹',bin:'rest'},
  {id:'sponge',name:'Alter Putzschwamm',picture:'🧽',bin:'rest'},
  {id:'ceramic',name:'Kaputter Porzellanteller',picture:'🍽️',bin:'rest'},
  {id:'plush',name:'Kaputtes Kuscheltier',picture:'🧸',bin:'rest'},
  {id:'shoe',name:'Kaputter Schuh',picture:'👟',bin:'rest'},
  {id:'can',name:'Leere Konservendose',picture:'🥫',bin:'yellow'},
  {id:'carton',name:'Leerer Saftkarton',picture:'🧃',bin:'yellow'},
  {id:'shampoo',name:'Leere Shampooflasche',picture:'🧴',bin:'yellow'},
  {id:'bag',name:'Leere Plastiktüte',picture:'🛍️',bin:'yellow'},
  {id:'cup',name:'Leerer Joghurtbecher',picture:'🥛',bin:'yellow'},
  {id:'toothbrush',name:'Alte Zahnbürste',picture:'🪥',bin:'yellow'},
  {id:'screw',name:'Metallschraube',picture:'🔩',bin:'yellow'},
  {id:'fork',name:'Plastikgabel',picture:'🍴',bin:'yellow'},
  {id:'bottle',name:'Leere Spülmittelflasche',picture:'🧴',bin:'yellow'},
  {id:'plastic-pot',name:'Leerer Kunststoff-Blumentopf',picture:'🪴',bin:'yellow'},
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
