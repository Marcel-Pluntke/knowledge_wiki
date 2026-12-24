import photo0 from '../assets/waste-photos/tissue.webp';
import photo1 from '../assets/waste-photos/diaper.webp';
import photo2 from '../assets/waste-photos/sock.webp';
import photo3 from '../assets/waste-photos/bandage.webp';
import photo4 from '../assets/waste-photos/sponge.webp';
import photo5 from '../assets/waste-photos/ceramic.webp';
import photo6 from '../assets/waste-photos/swab.webp';
import photo7 from '../assets/waste-photos/pencil.webp';
import photo8 from '../assets/waste-photos/can.webp';
import photo9 from '../assets/waste-photos/carton.webp';
import photo10 from '../assets/waste-photos/shampoo.webp';
import photo11 from '../assets/waste-photos/bag.webp';
import photo12 from '../assets/waste-photos/cup.webp';
import photo13 from '../assets/waste-photos/toothbrush.webp';
import photo14 from '../assets/waste-photos/wrapper.webp';
import photo15 from '../assets/waste-photos/cap.webp';
import photo16 from '../assets/waste-photos/bottle.webp';
import photo17 from '../assets/waste-photos/tub.webp';
import photo18 from '../assets/waste-photos/tissue-b.webp';
import photo19 from '../assets/waste-photos/diaper-b.webp';
import photo20 from '../assets/waste-photos/ceramic-b.webp';
import photo21 from '../assets/waste-photos/mask.webp';
import photo22 from '../assets/waste-photos/cotton.webp';
import photo23 from '../assets/waste-photos/mask-b.webp';
import photo24 from '../assets/waste-photos/fork.webp';
import photo25 from '../assets/waste-photos/foil.webp';
import photo26 from '../assets/waste-photos/cap-b.webp';
import photo27 from '../assets/waste-photos/lunch.webp';
import photo28 from '../assets/waste-photos/cutlery.webp';
import photo29 from '../assets/waste-photos/soap.webp';
import photo30 from '../assets/waste-photos/clearcup.webp';
import photo31 from '../assets/waste-photos/bag-b.webp';

export type Bin = 'rest' | 'yellow';
export type WasteCard = {id:string; name:string; photo:string; bin:Bin};
export const bins = {
  rest:{name:'Restmüll', color:'#25292f'},
  yellow:{name:'Gelbe Tonne', color:'#ffd43b'},
} as const;
export const cards: WasteCard[] = [
  {id:"tissue",name:"Dreckiges Taschentuch",photo:photo0,bin:"rest"},
  {id:"diaper",name:"Windel",photo:photo1,bin:"rest"},
  {id:"sock",name:"Kaputte Socke",photo:photo2,bin:"rest"},
  {id:"bandage",name:"Pflaster",photo:photo3,bin:"rest"},
  {id:"sponge",name:"Alter Schwamm",photo:photo4,bin:"rest"},
  {id:"ceramic",name:"Kaputter Teller",photo:photo5,bin:"rest"},
  {id:"swab",name:"Wattestäbchen",photo:photo6,bin:"rest"},
  {id:"pencil",name:"Kaputter Bleistift",photo:photo7,bin:"rest"},
  {id:"can",name:"Leere Dose",photo:photo8,bin:"yellow"},
  {id:"carton",name:"Leerer Getränkekarton",photo:photo9,bin:"yellow"},
  {id:"shampoo",name:"Leere Shampooflasche",photo:photo10,bin:"yellow"},
  {id:"bag",name:"Leere Plastiktüte",photo:photo11,bin:"yellow"},
  {id:"cup",name:"Leerer Joghurtbecher",photo:photo12,bin:"yellow"},
  {id:"toothbrush",name:"Alte Zahnbürste",photo:photo13,bin:"yellow"},
  {id:"wrapper",name:"Leere Süßigkeitenverpackung",photo:photo14,bin:"yellow"},
  {id:"cap",name:"Plastikdeckel",photo:photo15,bin:"yellow"},
  {id:"bottle",name:"Leere Spülmittelflasche",photo:photo16,bin:"yellow"},
  {id:"tub",name:"Leere Plastikverpackung",photo:photo17,bin:"yellow"},
  {id:"tissue-b",name:"Dreckiges Taschentuch",photo:photo18,bin:"rest"},
  {id:"diaper-b",name:"Windel",photo:photo19,bin:"rest"},
  {id:"ceramic-b",name:"Kaputter Teller",photo:photo20,bin:"rest"},
  {id:"mask",name:"Alte Maske",photo:photo21,bin:"rest"},
  {id:"cotton",name:"Wattepads",photo:photo22,bin:"rest"},
  {id:"mask-b",name:"Alte Maske",photo:photo23,bin:"rest"},
  {id:"fork",name:"Plastikgabel",photo:photo24,bin:"yellow"},
  {id:"foil",name:"Alufolie",photo:photo25,bin:"yellow"},
  {id:"cap-b",name:"Plastikdeckel",photo:photo26,bin:"yellow"},
  {id:"lunch",name:"Leere Essensverpackung",photo:photo27,bin:"yellow"},
  {id:"cutlery",name:"Plastikbesteck",photo:photo28,bin:"yellow"},
  {id:"soap",name:"Leere Seifenflasche",photo:photo29,bin:"yellow"},
  {id:"clearcup",name:"Leerer Plastikbecher",photo:photo30,bin:"yellow"},
  {id:"bag-b",name:"Leere Plastiktüte",photo:photo31,bin:"yellow"},
];
function shuffle<T>(values:readonly T[],random:()=>number):T[]{
  const copy=[...values];
  for(let i=copy.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}
  return copy;
}
export function makeRound(random=Math.random):WasteCard[]{
  // A child sees five different object types per bin, with random photo variants.
  const sample=(bin:Bin)=>{
    const groups=new Map<string,WasteCard[]>();
    for(const card of cards.filter(c=>c.bin===bin)){
      const variants=groups.get(card.name)??[];variants.push(card);groups.set(card.name,variants);
    }
    return shuffle([...groups.values()],random).slice(0,5).map(variants=>variants[Math.floor(random()*variants.length)]);
  };
  return shuffle([...sample('rest'),...sample('yellow')],random);
}
export function swipeChoice(dx:number,dy:number):Bin|null{
  return Math.abs(dx)>=45&&Math.abs(dx)>Math.abs(dy)?(dx<0?'rest':'yellow'):null;
}

export const photoCredits = [
  {
    "id": "tissue",
    "title": "Crumpled tissue paper.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Crumpled_tissue_paper.jpg",
    "artist": "Uraniumneptuniumplutonium929394",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "changes": "Ausschnitt, verkleinert und als WebP gespeichert"
  },
  {
    "id": "diaper",
    "title": "Couche culotte Couche-culotte Jetable Diaper Nappy Disposable Windel Einweg Pañal Desechables bébé baby bebé 03.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Couche_culotte_Couche-culotte_Jetable_Diaper_Nappy_Disposable_Windel_Einweg_Pa%C3%B1al_Desechables_b%C3%A9b%C3%A9_baby_beb%C3%A9_03.jpg",
    "artist": "Ip19216811",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "sock",
    "title": "Sock with holes.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Sock_with_holes.jpg",
    "artist": "BD2412",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "bandage",
    "title": "Plåster - Adhesive bandage - 2025.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Pl%C3%A5ster_-_Adhesive_bandage_-_2025.jpg",
    "artist": "Foto: Jonn Leffmann / Wikipedia",
    "license": "CC BY 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/4.0",
    "changes": "Ausschnitt, verkleinert und als WebP gespeichert"
  },
  {
    "id": "sponge",
    "title": "Cleaning sponge.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Cleaning_sponge.jpg",
    "artist": "Jiafei Slay Queen",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "ceramic",
    "title": "Broken Plate.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Broken_Plate.jpg",
    "artist": "ProjectManhattan",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "swab",
    "title": "Wattenstaafje.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Wattenstaafje.JPG",
    "artist": "Silver Spoon",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "pencil",
    "title": "A broken pencil.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:A_broken_pencil.jpg",
    "artist": "Pwlps",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "can",
    "title": "Empty tin can2009-01-19.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Empty_tin_can2009-01-19.jpg",
    "artist": "Sun Ladder",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "carton",
    "title": "Getränkekarton SIG Combibloc Klein Retusche 2.Dateiendung.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Getr%C3%A4nkekarton_SIG_Combibloc_Klein_Retusche_2.Dateiendung.jpg",
    "artist": "Herrick; retuschierte Version: Saibo",
    "license": "CC BY-SA 3.0 de",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/de/deed.en",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "shampoo",
    "title": "Shampoo Sanft.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Shampoo_Sanft.jpg",
    "artist": "Alexander.stohr (de.wikipedia)",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "bag",
    "title": "Plastic shopping bag of Sakae.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Plastic_shopping_bag_of_Sakae.JPG",
    "artist": "Tokumeigakarinoaoshima",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "cup",
    "title": "Envase de yogur.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Envase_de_yogur.jpg",
    "artist": "Hispalois",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "toothbrush",
    "title": "Old toothbrush.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Old_toothbrush.jpg",
    "artist": "Zilzy",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Ausschnitt, verkleinert und als WebP gespeichert"
  },
  {
    "id": "wrapper",
    "title": "Candies wrapper.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Candies_wrapper.JPG",
    "artist": "Aleksey Pogrebnoj-Alexandroff",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "cap",
    "title": "Light blue plastic bottle lid.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Light_blue_plastic_bottle_lid.jpg",
    "artist": "Fructibus",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "bottle",
    "title": "Plastic bottle hdpe.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Plastic_bottle_hdpe.jpg",
    "artist": "Neil Cummings",
    "license": "CC BY-SA 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/2.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "tub",
    "title": "Tub of cottage cheese.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Tub_of_cottage_cheese.jpg",
    "artist": "Rlsheehan",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "tissue-b",
    "title": "Used tissue paper on the ground.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Used_tissue_paper_on_the_ground.jpg",
    "artist": "ILoveCocomelon",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Ausschnitt, verkleinert und als WebP gespeichert"
  },
  {
    "id": "diaper-b",
    "title": "Couche culotte Couche-culotte Jetable Diaper Nappy Disposable Windel Einweg Pañal Desechables bébé baby bebé 01.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Couche_culotte_Couche-culotte_Jetable_Diaper_Nappy_Disposable_Windel_Einweg_Pa%C3%B1al_Desechables_b%C3%A9b%C3%A9_baby_beb%C3%A9_01.jpg",
    "artist": "Ip19216811",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "ceramic-b",
    "title": "Broken plates 1 2022-03-25.jpeg",
    "source": "https://commons.wikimedia.org/wiki/File:Broken_plates_1_2022-03-25.jpeg",
    "artist": "FASTILY",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "mask",
    "title": "An used disposable mask littered in Japan.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:An_used_disposable_mask_littered_in_Japan.jpg",
    "artist": "アラビア語ちゃんねる",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "cotton",
    "title": "Cotton pads - Δίσκοι ντεμακιγιάζ.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Cotton_pads_-_%CE%94%CE%AF%CF%83%CE%BA%CE%BF%CE%B9_%CE%BD%CF%84%CE%B5%CE%BC%CE%B1%CE%BA%CE%B9%CE%B3%CE%B9%CE%AC%CE%B6.JPG",
    "artist": "Evi Michailidou",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "mask-b",
    "title": "Discarded medical mask in Saint Paul, Minnesota (51698210729).jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Discarded_medical_mask_in_Saint_Paul,_Minnesota_(51698210729).jpg",
    "artist": "Lorie Shaull from St Paul, United States",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0",
    "changes": "Ausschnitt, verkleinert und als WebP gespeichert"
  },
  {
    "id": "fork",
    "title": "Blue plastic fork.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Blue_plastic_fork.jpg",
    "artist": "David Benbennick",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "foil",
    "title": "Aluminium cooking foil.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Aluminium_cooking_foil.jpg",
    "artist": "Lewis Ronald",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "cap-b",
    "title": "Plastic Bottle Cap.JPG",
    "source": "https://commons.wikimedia.org/wiki/File:Plastic_Bottle_Cap.JPG",
    "artist": "J.smith",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "lunch",
    "title": "HK white lunch box empty container LGM H28PL June 2018 01.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:HK_white_lunch_box_empty_container_LGM_H28PL_June_2018_01.jpg",
    "artist": "SIUkcjdkhvi",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "cutlery",
    "title": "Plasticware - isolated.png",
    "source": "https://commons.wikimedia.org/wiki/File:Plasticware_-_isolated.png",
    "artist": "Alanthebox",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/deed.en",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "soap",
    "title": "Plastic soap bottle.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Plastic_soap_bottle.jpg",
    "artist": "Santeri Viinamäki",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Verkleinert und als WebP gespeichert"
  },
  {
    "id": "clearcup",
    "title": "Disposable plastic cup.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Disposable_plastic_cup.jpg",
    "artist": "George E. Koronaios",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0",
    "changes": "Ausschnitt, verkleinert und als WebP gespeichert"
  },
  {
    "id": "bag-b",
    "title": "Hemdchentuete.jpg",
    "source": "https://commons.wikimedia.org/wiki/File:Hemdchentuete.jpg",
    "artist": "Phrontis",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0",
    "changes": "Ausschnitt, verkleinert und als WebP gespeichert"
  }
] as const;
