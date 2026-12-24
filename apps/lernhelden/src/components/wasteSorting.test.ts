import {describe,it,expect} from 'vitest';
import {cards,modes,makeRound,swipeChoice} from './wasteSorting';

describe('Müllhelden',()=>{
  it('has unique item ids and only supported bins',()=>{
    expect(new Set(cards.map(card=>card.id)).size).toBe(cards.length);
    expect(cards.every(card=>['rest','bio','yellow'].includes(card.bin))).toBe(true);
  });
  it.each(modes)('builds a balanced unique ten-card round for $id',({left,right})=>{
    const round=makeRound(left,right);
    expect(round).toHaveLength(10);
    expect(new Set(round.map(card=>card.id)).size).toBe(10);
    expect(round.filter(card=>card.bin===left)).toHaveLength(5);
    expect(round.filter(card=>card.bin===right)).toHaveLength(5);
  });
  it('only accepts intentional horizontal swipes',()=>{
    expect(swipeChoice(-60,10,'rest','yellow')).toBe('rest');
    expect(swipeChoice(60,10,'rest','yellow')).toBe('yellow');
    expect(swipeChoice(20,0,'rest','yellow')).toBeNull();
    expect(swipeChoice(60,100,'rest','yellow')).toBeNull();
  });
});
