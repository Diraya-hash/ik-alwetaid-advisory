import { describe, expect, it } from 'vitest';
import {
  legalCards,
  toGamePoints,
  splitGamePoints,
  totalRawPoints,
  winningIndex,
  type CardId,
} from '@/lib/cards';

const sun = { mode: 'sun' as const };
const hokmS = { mode: 'hokm' as const, trump: 'S' as const };

describe('card totals', () => {
  it('sun totals 130 with last trick, hokm 162', () => {
    expect(totalRawPoints(sun)).toBe(130);
    expect(totalRawPoints(hokmS)).toBe(162);
  });
});

describe('trick winner', () => {
  it('sun: 10 beats king, off-suit ace never wins', () => {
    expect(winningIndex(['9D', 'AS', '10D', 'KD'], sun)).toBe(2);
  });
  it('hokm: any trump beats a side-suit ace', () => {
    expect(winningIndex(['AH', '8H', 'KH', '7S'], hokmS)).toBe(3);
  });
  it('hokm trump order J > 9 > A', () => {
    expect(winningIndex(['AS', '8S', '9S', 'JS'], hokmS)).toBe(3);
    expect(winningIndex(['AS', '9S'], hokmS)).toBe(1);
  });
  it('higher trump beats lower trump even when played later', () => {
    expect(winningIndex(['AD', '7D', 'QS', 'KS'], hokmS)).toBe(3);
  });
});

describe('legal cards', () => {
  it('must follow suit', () => {
    expect(legalCards(['9H', 'QH', 'AS', '10D'], ['8H'], sun).sort()).toEqual(['9H', 'QH']);
  });
  it('sun: void means anything', () => {
    expect(legalCards(['7S', 'AC'], ['KD'], sun)).toHaveLength(2);
  });
  it('hokm: void + opponent winning => must trump', () => {
    expect(legalCards(['7S', 'AD', '9C'], ['AH', '8H', 'KH'], hokmS)).toEqual(['7S']);
  });
  it('hokm: void + partner winning => free', () => {
    const hokmC = { mode: 'hokm' as const, trump: 'C' as const };
    expect(legalCards(['8C', 'KS', '7H'], ['10D', 'AD', '7D'], hokmC)).toHaveLength(3);
  });
  it('hokm: must overtrump an opponent trump', () => {
    expect(legalCards(['KS', '8S', '10H'], ['AD', '7D', 'QS'], hokmS)).toEqual(['KS']);
  });
  it('hokm: trump led, must beat opponent if able', () => {
    const hokmH = { mode: 'hokm' as const, trump: 'H' as const };
    expect(legalCards(['JH', 'KH', 'AC'], ['AH', '8H', '9H'], hokmH)).toEqual(['JH']);
  });
  it('empty trick: anything', () => {
    const hand: CardId[] = ['AS', '7D'];
    expect(legalCards(hand, [], hokmS)).toEqual(hand);
  });
});

describe('game points', () => {
  it('sun: x2 /10 rounded', () => {
    expect(toGamePoints(78, 'sun')).toBe(16);
    expect(toGamePoints(52, 'sun')).toBe(10);
    expect(toGamePoints(75, 'sun')).toBe(15);
    expect(toGamePoints(60, 'sun')).toBe(12);
    expect(toGamePoints(65, 'sun')).toBe(13);
  });
  it('hokm: /10, .5 rounds down', () => {
    expect(toGamePoints(97, 'hokm')).toBe(10);
    expect(toGamePoints(85, 'hokm')).toBe(8);
    expect(toGamePoints(86, 'hokm')).toBe(9);
    expect(toGamePoints(103, 'hokm')).toBe(10);
  });
  it('split always sums to round total', () => {
    for (let x = 0; x <= 130; x++) expect(splitGamePoints(x, 'sun').reduce((a, b) => a + b)).toBe(26);
    for (let x = 0; x <= 162; x++) expect(splitGamePoints(x, 'hokm').reduce((a, b) => a + b)).toBe(16);
  });
  it('sun remainder matches computing the other team directly', () => {
    for (let x = 0; x <= 130; x++) expect(splitGamePoints(x, 'sun')[1]).toBe(toGamePoints(130 - x, 'sun'));
  });
});
