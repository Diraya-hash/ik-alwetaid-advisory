import type { Block } from '@/content/types';
import { SUIT_INFO, SUITS, SUN_ORDER, TRUMP_ORDER, type CardId, type Mode } from '@/lib/cards';
import { PlayingCard } from './PlayingCard';
import { SeatsDiagram, TrickView } from './Table';

function CardRow({ cards, labels, highlight, caption }: { cards: CardId[]; labels?: boolean; highlight?: CardId[]; caption?: string }) {
  return (
    <figure>
      <div className="flex flex-wrap justify-center gap-2">
        {cards.map((c) => (
          <PlayingCard
            key={c}
            id={c}
            label={labels}
            ring={highlight?.includes(c) ? 'gold' : undefined}
            dim={highlight ? !highlight.includes(c) : false}
          />
        ))}
      </div>
      {caption && <figcaption className="mt-2 text-center text-sm text-felt-100/90">{caption}</figcaption>}
    </figure>
  );
}

function Ranking({ mode, caption }: { mode: Mode; caption?: string }) {
  const order = mode === 'sun' ? SUN_ORDER : TRUMP_ORDER;
  const suit = mode === 'sun' ? 'S' : 'H';
  return (
    <figure className="rounded-2xl bg-felt-950/30 p-3">
      <div className="mb-2 flex items-center justify-between gap-2 text-xs font-bold text-gold-300">
        <span>الأقوى</span>
        <span aria-hidden className="h-px flex-1 bg-gradient-to-l from-gold-400 to-gold-400/10" />
        <span>الأضعف</span>
      </div>
      <ol className="grid grid-cols-4 justify-items-center gap-y-2 sm:grid-cols-8 sm:gap-2">
        {order.map((r, i) => (
          <li key={r} className="flex flex-col items-center gap-1">
            <span className="text-[10px] font-bold text-felt-100/70">{i + 1}</span>
            <PlayingCard id={`${r}${suit}` as CardId} size="sm" label />
          </li>
        ))}
      </ol>
      {caption && <figcaption className="mt-2 text-center text-sm text-felt-100/90">{caption}</figcaption>}
    </figure>
  );
}

function SuitsGrid() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {SUITS.map((s) => {
        const info = SUIT_INFO[s];
        return (
          <div key={s} className="flex items-center gap-3 rounded-2xl bg-white p-3 shadow-card">
            <span dir="ltr" className={`text-4xl leading-none ${info.red ? 'text-suitred' : 'text-slate-900'}`}>
              {info.symbol}
            </span>
            <span className="text-lg font-bold text-felt-900">{info.name}</span>
          </div>
        );
      })}
    </div>
  );
}

const NOTE_STYLE = {
  tip: { cls: 'border-gold-400/60 bg-gold-400/10', icon: '💡', title: 'نصيحة' },
  warn: { cls: 'border-rose-300/60 bg-rose-500/10', icon: '⚠️', title: 'انتبه' },
  variation: { cls: 'border-sky-300/60 bg-sky-400/10', icon: '🔀', title: 'تختلف بين الجلسات' },
} as const;

export function LessonBlock({ block }: { block: Block }) {
  switch (block.type) {
    case 'text':
      return <p className="text-[1.05rem] leading-8 text-felt-50">{block.text}</p>;
    case 'list':
      return (
        <ul className="space-y-2 ps-1">
          {block.items.map((it) => (
            <li key={it} className="flex gap-2 leading-7 text-felt-50">
              <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-gold-400" />
              <span>{it}</span>
            </li>
          ))}
        </ul>
      );
    case 'cards':
      return <CardRow cards={block.cards} labels={block.labels} highlight={block.highlight} caption={block.caption} />;
    case 'suits':
      return <SuitsGrid />;
    case 'ranking':
      return <Ranking mode={block.mode} caption={block.caption} />;
    case 'table':
      return (
        <div className="overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full text-start text-sm sm:text-base">
            <thead className="bg-felt-950/50 text-gold-300">
              <tr>
                {block.head.map((h, i) => (
                  <th key={i} className="px-3 py-2 text-start font-bold">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {block.rows.map((row, i) => (
                <tr key={i} className="border-t border-white/10 odd:bg-white/[0.03]">
                  {row.map((cell, j) => (
                    <td key={j} className={`px-3 py-2 ${j === 0 ? 'font-bold text-white' : 'text-felt-50'}`}>
                      <bdi>{cell}</bdi>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    case 'trick':
      return <TrickView contract={block.contract} plays={block.plays} caption={block.caption} />;
    case 'seats':
      return <SeatsDiagram />;
    case 'note': {
      const n = NOTE_STYLE[block.tone];
      return (
        <aside className={`rounded-2xl border p-3 leading-7 ${n.cls}`}>
          <p className="mb-1 text-sm font-bold text-white">
            <span aria-hidden>{n.icon}</span> {n.title}
          </p>
          <p className="text-felt-50">{block.text}</p>
        </aside>
      );
    }
  }
}
