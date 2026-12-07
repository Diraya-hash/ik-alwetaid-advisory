// Baloot card model and rules.
// These rules follow common Saudi Baloot practice; see content/lessons.ts for
// how variations are explained to the learner.

export type Suit = 'S' | 'H' | 'D' | 'C';
export type Rank = '7' | '8' | '9' | '10' | 'J' | 'Q' | 'K' | 'A';
/** A card is written as rank + suit, e.g. "AS", "10H", "JD". */
export type CardId = `${Rank}${Suit}`;

export type Mode = 'sun' | 'hokm';
export interface Contract {
  mode: Mode;
  /** Only for hokm. */
  trump?: Suit;
}

export const SUITS: Suit[] = ['S', 'H', 'D', 'C'];
export const RANKS: Rank[] = ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

export const SUIT_INFO: Record<Suit, { name: string; symbol: string; red: boolean }> = {
  S: { name: 'سبيت', symbol: '♠', red: false },
  H: { name: 'هاص', symbol: '♥', red: true },
  D: { name: 'ديمن', symbol: '♦', red: true },
  C: { name: 'شريا', symbol: '♣', red: false },
};

export const RANK_NAME: Record<Rank, string> = {
  A: 'الإكة',
  K: 'الشايب',
  Q: 'البنت',
  J: 'الولد',
  '10': 'العشرة',
  '9': 'التسعة',
  '8': 'الثمانية',
  '7': 'السبعة',
};

/** Strongest first. Used in sun, and for non-trump suits in hokm. */
export const SUN_ORDER: Rank[] = ['A', '10', 'K', 'Q', 'J', '9', '8', '7'];
/** Strongest first. Used only for the trump suit in hokm. */
export const TRUMP_ORDER: Rank[] = ['J', '9', 'A', '10', 'K', 'Q', '8', '7'];
/** Natural order used for sequences in projects (lowest first). */
export const SEQUENCE_ORDER: Rank[] = ['7', '8', '9', '10', 'J', 'Q', 'K', 'A'];

export const SUN_POINTS: Record<Rank, number> = { A: 11, '10': 10, K: 4, Q: 3, J: 2, '9': 0, '8': 0, '7': 0 };
export const TRUMP_POINTS: Record<Rank, number> = { J: 20, '9': 14, A: 11, '10': 10, K: 4, Q: 3, '8': 0, '7': 0 };
export const LAST_TRICK_BONUS = 10;

export function parseCard(id: CardId): { rank: Rank; suit: Suit } {
  const suit = id.slice(-1) as Suit;
  const rank = id.slice(0, -1) as Rank;
  return { rank, suit };
}

export function cardName(id: CardId): string {
  const { rank, suit } = parseCard(id);
  return `${RANK_NAME[rank]} ${SUIT_INFO[suit].name}`;
}

export function isTrump(id: CardId, c: Contract): boolean {
  return c.mode === 'hokm' && parseCard(id).suit === c.trump;
}

export function cardPoints(id: CardId, c: Contract): number {
  const { rank } = parseCard(id);
  return isTrump(id, c) ? TRUMP_POINTS[rank] : SUN_POINTS[rank];
}

/** Higher = stronger, inside its own suit. */
function strength(id: CardId, c: Contract): number {
  const { rank } = parseCard(id);
  const order = isTrump(id, c) ? TRUMP_ORDER : SUN_ORDER;
  return order.length - order.indexOf(rank);
}

/** Index (into `trick`) of the card currently winning the trick. */
export function winningIndex(trick: CardId[], c: Contract): number {
  if (trick.length === 0) return -1;
  let best = 0;
  for (let i = 1; i < trick.length; i++) {
    const cur = trick[i];
    const top = trick[best];
    const curT = isTrump(cur, c);
    const topT = isTrump(top, c);
    if (curT && !topT) best = i;
    else if (curT === topT) {
      const sameSuit = parseCard(cur).suit === parseCard(top).suit;
      // A card of another (non-trump) suit than the winning card can never win.
      if (sameSuit && strength(cur, c) > strength(top, c)) best = i;
    }
  }
  return best;
}

export function trickPoints(trick: CardId[], c: Contract): number {
  return trick.reduce((s, id) => s + cardPoints(id, c), 0);
}

/**
 * Which cards from `hand` may legally be played.
 * `trick` is the cards already played this trick, in order.
 * Players alternate teams, so the card at index i is played by the partner
 * when (trick.length - i) is even (i.e. two seats before us).
 *
 * Rules applied:
 *  - Always follow the led suit if you can.
 *  - Hokm, trump led: if an opponent is winning, you must beat their trump if you can.
 *  - Hokm, cannot follow: if an opponent is winning and you have trumps, you must
 *    trump, and beat an opponent's trump if you can. If your partner is winning,
 *    you are free.
 * Strict "must undertrump" details vary between groups; this engine is lenient
 * when no trump of yours can beat the winning trump.
 */
export function legalCards(hand: CardId[], trick: CardId[], c: Contract): CardId[] {
  if (trick.length === 0) return [...hand];
  const led = parseCard(trick[0]).suit;
  const win = winningIndex(trick, c);
  const partnerWinning = (trick.length - win) % 2 === 0;
  const winningCard = trick[win];

  const beats = (card: CardId) => winningIndex([...trick, card], c) === trick.length;

  const followers = hand.filter((h) => parseCard(h).suit === led);
  if (followers.length > 0) {
    if (c.mode === 'hokm' && led === c.trump && !partnerWinning) {
      const higher = followers.filter(beats);
      if (higher.length > 0) return higher;
    }
    return followers;
  }

  if (c.mode === 'sun' || partnerWinning) return [...hand];

  const trumps = hand.filter((h) => isTrump(h, c));
  if (trumps.length === 0) return [...hand];
  if (isTrump(winningCard, c)) {
    const higher = trumps.filter(beats);
    return higher.length > 0 ? higher : [...hand];
  }
  return trumps;
}

/** Total raw card points in a full hand (all 32 cards + last trick). */
export function totalRawPoints(c: Contract): number {
  let sum = 0;
  for (const s of SUITS) for (const r of RANKS) sum += cardPoints(`${r}${s}` as CardId, c);
  return sum + LAST_TRICK_BONUS;
}

/** Game points available in a normal hand. */
export const ROUND_TOTAL: Record<Mode, number> = { sun: 26, hokm: 16 };
/** Game points when one team takes all 8 tricks (kaboot). */
export const KABOOT_TOTAL: Record<Mode, number> = { sun: 44, hokm: 25 };

/**
 * Convert a team's raw card points (including the last-trick 10) into game points.
 * Sun: x2 then /10, rounded to nearest (never lands on .5).
 * Hokm: /10, and an exact .5 rounds DOWN (common Saudi practice; some groups differ).
 * The usual practice is to compute one team and give the other team the remainder.
 */
export function toGamePoints(raw: number, mode: Mode): number {
  if (mode === 'sun') return Math.round((raw * 2) / 10);
  const whole = Math.floor(raw / 10);
  const rem = raw % 10;
  return rem > 5 ? whole + 1 : whole;
}

export function splitGamePoints(rawTeamA: number, mode: Mode): [number, number] {
  const a = toGamePoints(rawTeamA, mode);
  return [a, ROUND_TOTAL[mode] - a];
}

export type ProjectKind = 'sira' | 'fifty' | 'hundred' | 'fourHundred' | 'baloot';
/** Game-point value of each project. Four hundred exists only in sun; baloot only in hokm. */
export const PROJECT_POINTS: Record<ProjectKind, { sun: number | null; hokm: number | null }> = {
  sira: { sun: 4, hokm: 2 },
  fifty: { sun: 10, hokm: 5 },
  hundred: { sun: 20, hokm: 10 },
  fourHundred: { sun: 40, hokm: null },
  baloot: { sun: null, hokm: 2 },
};
