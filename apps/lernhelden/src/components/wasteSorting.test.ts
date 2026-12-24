import {describe,it,expect} from 'vitest';
import {cards,makeRound,swipeChoice,photoCredits} from './wasteSorting';
describe('Müllhelden',()=>{
  it('only includes unique cards for Restmüll and Gelbe Tonne',()=>{
    expect(cards.length).toBeGreaterThanOrEqual(30);
    expect(new Set(cards.map(card=>card.id)).size).toBe(cards.length);
    expect(new Set(cards.map(card=>card.bin))).toEqual(new Set(['rest','yellow']));
  });
  it('bundles a real photo and a license credit for every card',()=>{
    expect(new Set(photoCredits.map(credit=>credit.id))).toEqual(new Set(cards.map(card=>card.id)));
    expect(cards.every(card=>card.photo.endsWith('.webp')||card.photo.startsWith('data:image/webp'))).toBe(true);
    expect(photoCredits.every(credit=>credit.source.startsWith('https://commons.wikimedia.org/')&&credit.licenseUrl.startsWith('https://creativecommons.org/')&&credit.artist.length>0)).toBe(true);
  });
  it('builds a balanced unique ten-card round',()=>{
    const round=makeRound();
    expect(round).toHaveLength(10);
    expect(new Set(round.map(card=>card.id)).size).toBe(10);
    expect(new Set(round.map(card=>card.name)).size).toBe(10);
    expect(round.filter(card=>card.bin==='rest')).toHaveLength(5);
    expect(round.filter(card=>card.bin==='yellow')).toHaveLength(5);
  });
  it('only accepts intentional horizontal swipes into the two fixed bins',()=>{
    expect(swipeChoice(-60,10)).toBe('rest');
    expect(swipeChoice(60,10)).toBe('yellow');
    expect(swipeChoice(20,0)).toBeNull();
    expect(swipeChoice(60,100)).toBeNull();
  });
});
