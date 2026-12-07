import { describe, expect, it } from 'vitest';
import { lessons } from '@/content/lessons';
import { quizzes } from '@/content/quizzes';
import { scenarios } from '@/content/scenarios';
import { legalCards, RANKS, SUITS, type CardId } from '@/lib/cards';
import { illegalReason } from '@/lib/feedback';

const allCards = new Set(SUITS.flatMap((s) => RANKS.map((r) => `${r}${s}`)));
const valid = (c: CardId) => allCards.has(c);

describe('lessons', () => {
  it('has 5 lessons with unique ids and steps', () => {
    expect(lessons).toHaveLength(5);
    expect(new Set(lessons.map((l) => l.id)).size).toBe(5);
    for (const l of lessons) expect(l.steps.length).toBeGreaterThan(2);
  });
  it('every card in lessons is a real baloot card', () => {
    for (const l of lessons)
      for (const s of l.steps)
        for (const b of s.blocks) {
          if (b.type === 'cards') b.cards.forEach((c) => expect(valid(c), c).toBe(true));
          if (b.type === 'trick') b.plays.forEach((p) => expect(valid(p.card), p.card).toBe(true));
        }
  });
  it('trick examples are legal play order (each seat once, counter-clockwise)', () => {
    const order = ['me', 'right', 'partner', 'left'];
    for (const l of lessons)
      for (const s of l.steps)
        for (const b of s.blocks) {
          if (b.type !== 'trick') continue;
          const seats = b.plays.map((p) => p.who);
          const start = order.indexOf(seats[0]);
          seats.forEach((w, i) => expect(w).toBe(order[(start + i) % 4]));
        }
  });
});

describe('quizzes', () => {
  it('one quiz per lesson, 3-5 questions, valid answers', () => {
    expect(quizzes.map((q) => q.lessonId).sort()).toEqual(lessons.map((l) => l.id).sort());
    for (const q of quizzes) {
      expect(q.questions.length).toBeGreaterThanOrEqual(3);
      expect(q.questions.length).toBeLessThanOrEqual(5);
      for (const qq of q.questions) {
        expect(qq.answer).toBeGreaterThanOrEqual(0);
        expect(qq.answer).toBeLessThan(qq.options.length);
        qq.cards?.forEach((c) => expect(valid(c)).toBe(true));
        Object.keys(qq.whyWrong ?? {}).forEach((k) => expect(Number(k)).not.toBe(qq.answer));
      }
    }
  });
});

describe('scenarios', () => {
  it('ids unique', () => {
    expect(new Set(scenarios.map((s) => s.id)).size).toBe(scenarios.length);
  });
  for (const sc of scenarios) {
    it(`${sc.id}: consistent with the rules engine`, () => {
      const all = [...sc.plays.map((p) => p.card), ...sc.hand];
      all.forEach((c) => expect(valid(c), c).toBe(true));
      expect(new Set(all).size).toBe(all.length); // no duplicate cards
      // counter-clockwise order ending with me
      const order = ['right', 'partner', 'left'].slice(3 - sc.plays.length);
      expect(sc.plays.map((p) => p.who)).toEqual(order);
      if (sc.contract.mode === 'hokm') expect(sc.contract.trump).toBeDefined();
      const trick = sc.plays.map((p) => p.card);
      const legal = legalCards(sc.hand, trick, sc.contract);
      for (const b of sc.best) expect(legal, `best ${b} must be legal`).toContain(b);
      for (const o of sc.okay ?? []) expect(legal, `okay ${o} must be legal`).toContain(o);
      for (const c of sc.hand) {
        if (!legal.includes(c)) expect(illegalReason(c, sc.hand, trick, sc.contract)).toBeTruthy();
      }
      for (const k of Object.keys(sc.notes ?? {})) expect(sc.hand).toContain(k);
    });
  }
});
