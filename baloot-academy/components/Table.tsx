import { winningIndex, type CardId, type Contract, SUIT_INFO } from '@/lib/cards';
import type { Seat } from '@/content/types';
import { PlayingCard } from './PlayingCard';

export const SEAT_NAME: Record<Seat, string> = {
  me: 'أنت',
  right: 'خصم (يمين)',
  partner: 'شريكك',
  left: 'خصم (يسار)',
};

// Physical positions: in RTL the visual right must stay the player's right.
const POS: Record<Seat, string> = {
  partner: 'top-2 left-1/2 -translate-x-1/2 flex-col',
  me: 'bottom-2 left-1/2 -translate-x-1/2 flex-col-reverse',
  right: 'right-2 top-1/2 -translate-y-1/2 flex-col',
  left: 'left-2 top-1/2 -translate-y-1/2 flex-col',
};

export function contractLabel(c: Contract): string {
  if (c.mode === 'sun') return 'صن';
  const t = SUIT_INFO[c.trump!];
  return `حكم ${t.name} ${t.symbol}`;
}

/** A felt table showing the cards played in one trick. */
export function TrickView({
  contract,
  plays,
  caption,
  showWinner = true,
  pending,
}: {
  contract: Contract;
  plays: { who: Seat; card: CardId }[];
  caption?: string;
  showWinner?: boolean;
  /** Seat whose turn it is (shown with a "?" slot). */
  pending?: Seat;
}) {
  const win = showWinner && plays.length > 0 ? winningIndex(plays.map((p) => p.card), contract) : -1;
  const seats: Seat[] = ['partner', 'right', 'left', 'me'];

  return (
    <figure className="w-full">
      <div className="relative mx-auto h-64 w-full max-w-sm rounded-[2rem] border-4 border-felt-950/60 bg-[radial-gradient(circle_at_center,#2a8354_0%,#185437_75%)] shadow-inner sm:h-72">
        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-felt-950/50 px-3 py-1 text-xs font-bold text-gold-300">
          {contractLabel(contract)}
        </span>
        {seats.map((seat) => {
          const idx = plays.findIndex((p) => p.who === seat);
          const play = idx >= 0 ? plays[idx] : undefined;
          return (
            <div key={seat} className={`absolute flex items-center gap-1 ${POS[seat]}`}>
              <span className={`whitespace-nowrap rounded-full px-2 text-[11px] ${seat === 'me' || seat === 'partner' ? 'bg-gold-400/20 text-gold-300' : 'bg-black/25 text-felt-50/80'}`}>
                {SEAT_NAME[seat]}
                {idx >= 0 && <span className="opacity-70"> · {idx + 1}</span>}
              </span>
              {play ? (
                <PlayingCard id={play.card} size="sm" ring={idx === win ? 'gold' : undefined} className="animate-pop" />
              ) : pending === seat ? (
                <div className="flex h-16 w-11 items-center justify-center rounded-md border-2 border-dashed border-gold-300/70 text-lg font-bold text-gold-300">؟</div>
              ) : (
                <div className="h-16 w-11 rounded-md border border-dashed border-white/15" />
              )}
            </div>
          );
        })}
      </div>
      {caption && <figcaption className="mt-2 text-center text-sm text-felt-100/90">{caption}</figcaption>}
    </figure>
  );
}

export function SeatsDiagram() {
  const seats: Seat[] = ['partner', 'right', 'left', 'me'];
  return (
    <div className="relative mx-auto h-56 w-full max-w-xs rounded-[2rem] border-4 border-felt-950/60 bg-[radial-gradient(circle_at_center,#2a8354_0%,#185437_75%)]">
      {seats.map((seat) => (
        <div key={seat} className={`absolute flex ${POS[seat]}`}>
          <span
            className={`rounded-xl px-3 py-2 text-sm font-bold ${seat === 'me' || seat === 'partner' ? 'bg-gold-400 text-felt-950' : 'bg-white/90 text-felt-900'}`}
          >
            {SEAT_NAME[seat]}
          </span>
        </div>
      ))}
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center text-xs text-felt-50/80">
        الذهبي = فريقك
        <br />
        الأبيض = الخصم
      </span>
    </div>
  );
}
