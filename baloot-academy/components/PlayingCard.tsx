import { cardName, parseCard, RANK_NAME, SUIT_INFO, type CardId } from '@/lib/cards';

type Size = 'sm' | 'md' | 'lg';

const SIZES: Record<Size, { box: string; corner: string; center: string }> = {
  sm: { box: 'w-11 h-16 rounded-md', corner: 'text-[11px]', center: 'text-xl' },
  md: { box: 'w-14 h-20 sm:w-16 sm:h-24 rounded-lg', corner: 'text-xs sm:text-sm', center: 'text-2xl sm:text-3xl' },
  lg: { box: 'w-16 h-24 sm:w-20 sm:h-28 rounded-xl', corner: 'text-sm sm:text-base', center: 'text-3xl sm:text-4xl' },
};

const FACE = new Set(['J', 'Q', 'K']);

export function PlayingCard({
  id,
  size = 'md',
  label = false,
  dim = false,
  ring,
  className = '',
}: {
  id: CardId;
  size?: Size;
  label?: boolean;
  dim?: boolean;
  ring?: 'gold' | 'green' | 'red' | 'amber';
  className?: string;
}) {
  const { rank, suit } = parseCard(id);
  const info = SUIT_INFO[suit];
  const s = SIZES[size];
  const color = info.red ? 'text-suitred' : 'text-slate-900';
  const ringCls =
    ring === 'gold'
      ? 'ring-4 ring-gold-400'
      : ring === 'green'
        ? 'ring-4 ring-emerald-400'
        : ring === 'red'
          ? 'ring-4 ring-rose-500'
          : ring === 'amber'
            ? 'ring-4 ring-amber-400'
            : 'ring-1 ring-black/10';

  return (
    <figure className={`inline-flex flex-col items-center gap-1 ${className}`}>
      <div
        dir="ltr"
        role="img"
        aria-label={cardName(id)}
        className={`relative select-none bg-white shadow-card ${s.box} ${ringCls} ${color} ${dim ? 'opacity-40 grayscale' : ''} transition`}
      >
        <span className={`absolute left-1 top-0.5 flex flex-col items-center font-bold leading-none ${s.corner}`}>
          <span>{rank}</span>
          <span>{info.symbol}</span>
        </span>
        <span className={`absolute bottom-0.5 right-1 flex rotate-180 flex-col items-center font-bold leading-none ${s.corner}`}>
          <span>{rank}</span>
          <span>{info.symbol}</span>
        </span>
        <span className="absolute inset-0 flex items-center justify-center">
          {FACE.has(rank) ? (
            <span className={`flex flex-col items-center font-extrabold leading-none ${s.center}`}>
              <span className="text-[0.8em]">{rank}</span>
              <span className="text-[0.6em]">{info.symbol}</span>
            </span>
          ) : (
            <span className={`${s.center} leading-none`}>{info.symbol}</span>
          )}
        </span>
      </div>
      {label && <figcaption className="text-[11px] font-medium text-felt-50/90 sm:text-xs">{RANK_NAME[rank]}</figcaption>}
    </figure>
  );
}
