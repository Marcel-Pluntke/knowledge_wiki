import {act,cleanup,fireEvent,render,screen} from '@testing-library/react';
import {afterEach,describe,expect,it,vi} from 'vitest';
import {WasteSortingGame} from './WasteSortingGame';
import {cards} from './wasteSorting';

afterEach(()=>{cleanup();vi.useRealTimers();});
describe('Müllhelden interaction',()=>{
  it('lets a child retry a wrong answer and advances after correct answers',()=>{
    vi.useFakeTimers();
    render(<WasteSortingGame/>);
    expect(screen.getByText('1 / 10')).toBeVisible();
    expect(screen.queryByRole('button',{name:/Bio/})).not.toBeInTheDocument();
    const first=cards.find(card=>screen.queryByRole('img',{name:card.name}))!;
    const left=screen.getByRole('button',{name:'Links: Restmüll'});
    const right=screen.getByRole('button',{name:'Rechts: Gelbe Tonne'});
    fireEvent.click(first.bin==='rest'?right:left);
    expect(screen.getByRole('status')).toHaveTextContent('Probier die andere Tonne');
    expect(screen.getByRole('img',{name:first.name})).toBeVisible();
    expect(screen.getByRole('img',{name:first.name}).tagName).toBe('IMG');
    fireEvent.click(first.bin==='rest'?left:right);
    expect(screen.getByRole('status')).toHaveTextContent('Richtig');
    act(()=>{vi.advanceTimersByTime(1100);});
    expect(screen.getByText('2 / 10')).toBeVisible();
    expect(screen.getByText('⭐ 0')).toBeVisible();
    for(let i=1;i<10;i++){
      const current=cards.find(card=>screen.queryByRole('img',{name:card.name}))!;
      fireEvent.click(screen.getByRole('button',{name:current.bin==='rest'?'Links: Restmüll':'Rechts: Gelbe Tonne'}));
      act(()=>{vi.advanceTimersByTime(1100);});
    }
    expect(screen.getByRole('heading',{name:'Super, Müllheld!'})).toBeVisible();
    expect(screen.getByText('⭐ 9 gleich beim ersten Versuch!')).toBeVisible();
    fireEvent.click(screen.getByRole('button',{name:'Nochmal spielen'}));
    expect(screen.getByText('1 / 10')).toBeVisible();
    expect(screen.getByText('⭐ 0')).toBeVisible();
  });
});
