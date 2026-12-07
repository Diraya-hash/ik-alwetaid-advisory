import { isTrump, legalCards, parseCard, SUIT_INFO, winningIndex, type CardId, type Contract } from './cards';

/** Plain-language reason why `card` cannot be played now (or null if it can). */
export function illegalReason(card: CardId, hand: CardId[], trick: CardId[], c: Contract): string | null {
  const legal = legalCards(hand, trick, c);
  if (legal.includes(card)) return null;
  const led = parseCard(trick[0]).suit;
  const ledName = SUIT_INFO[led].name;
  const hasLed = hand.some((h) => parseCard(h).suit === led);
  if (hasLed && parseCard(card).suit !== led) {
    return `معك ${ledName}، والأكلة بدأت بـ${ledName}، فلازم تتبع النوع.`;
  }
  if (hasLed) {
    return 'الخصم ماسك الأكلة بحكم، وأنت معك حكم أعلى منه، فلازم تكبّر عليه.';
  }
  const winning = trick[winningIndex(trick, c)];
  if (isTrump(winning, c) && isTrump(card, c)) {
    return 'الخصم قاطع بحكم، وأنت معك حكم أعلى منه، فلازم تكبّر عليه.';
  }
  return `ما معك ${ledName}، والخصم ماسك الأكلة، ومعك حكم، فلازم تقطع بالحكم.`;
}
