'use client';

import Link from 'next/link';
import { useState } from 'react';
import { scenarios } from '@/content/scenarios';
import type { Seat } from '@/content/types';
import { PlayingCard } from '@/components/PlayingCard';
import { btn, PageHeader, Panel, ProgressBar } from '@/components/Shell';
import { contractLabel, SEAT_NAME, TrickView } from '@/components/Table';
import { cardName, legalCards, trickPoints, winningIndex, type CardId } from '@/lib/cards';
import { illegalReason } from '@/lib/feedback';
import { useProgress } from '@/lib/progress';

type Verdict = 'best' | 'okay' | 'poor';

const VERDICT = {
  best: { title: 'اختيار ممتاز! ✨', cls: 'border-emerald-400/60 bg-emerald-500/10' },
  okay: { title: 'مقبول، بس فيه أفضل 👍', cls: 'border-gold-400/60 bg-gold-400/10' },
  poor: { title: 'مسموح، بس مو اختيار موفق 🤔', cls: 'border-orange-400/60 bg-orange-500/10' },
};

export default function PlayPage() {
  const { progress, update } = useProgress();
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState<CardId | null>(null);
  const [illegal, setIllegal] = useState<{ card: CardId; reason: string } | null>(null);
  const [showLegal, setShowLegal] = useState(false);
  const [finished, setFinished] = useState(false);
  const [sessionBest, setSessionBest] = useState(0);

  const sc = scenarios[index];
  const trick = sc.plays.map((p) => p.card);
  const legal = legalCards(sc.hand, trick, sc.contract);

  const pick = (card: CardId) => {
    if (picked) return;
    const reason = illegalReason(card, sc.hand, trick, sc.contract);
    if (reason) {
      setIllegal({ card, reason });
      return;
    }
    setIllegal(null);
    setPicked(card);
    if (sc.best.includes(card)) {
      setSessionBest((n) => n + 1);
      update((p) => ({ ...p, scenariosSolved: { ...p.scenariosSolved, [sc.id]: true } }));
    }
  };

  const reset = () => {
    setPicked(null);
    setIllegal(null);
    setShowLegal(false);
  };

  const next = () => {
    reset();
    if (index + 1 >= scenarios.length) setFinished(true);
    else setIndex(index + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (finished) {
    return (
      <div>
        <PageHeader title="جرّب اللعب" back="/" backLabel="الرئيسية" />
        <Panel className="animate-pop text-center">
          <div className="mb-2 text-5xl" aria-hidden>
            ♠️
          </div>
          <h2 className="text-2xl font-bold text-white">خلصت كل المواقف!</h2>
          <p className="mt-2 leading-8 text-felt-100">
            وصلت لأفضل ورقة في {sessionBest} من {scenarios.length} مواقف.
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              type="button"
              onClick={() => {
                setFinished(false);
                setIndex(0);
                setSessionBest(0);
              }}
              className={btn.primary}
            >
              ابدأ المواقف من جديد
            </button>
            <Link href="/learn/" className={btn.ghost}>
              راجع الدروس
            </Link>
          </div>
        </Panel>
      </div>
    );
  }

  const myPlay: { who: Seat; card: CardId }[] = picked ? [...sc.plays, { who: 'me', card: picked }] : sc.plays;
  const complete = myPlay.length === 4;
  const verdict: Verdict | null = picked ? (sc.best.includes(picked) ? 'best' : sc.okay?.includes(picked) ? 'okay' : 'poor') : null;
  const winnerIdx = complete ? winningIndex(myPlay.map((p) => p.card), sc.contract) : -1;
  const winner = winnerIdx >= 0 ? myPlay[winnerIdx].who : null;
  const ourTeam = winner === 'me' || winner === 'partner';

  return (
    <div>
      <PageHeader title="جرّب اللعب" back="/" backLabel="الرئيسية" />
      <div className="mb-4 flex items-center gap-3">
        <ProgressBar value={index + (picked ? 1 : 0)} max={scenarios.length} label="التقدم في المواقف" />
        <span className="shrink-0 text-sm text-felt-100/80">
          موقف {index + 1} من {scenarios.length}
        </span>
      </div>

      <Panel key={sc.id} className="animate-enter">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-xl font-bold text-gold-300">
            {sc.title}
            {progress.scenariosSolved[sc.id] && <span className="ms-2 text-sm text-emerald-300">✓ حليته قبل</span>}
          </h2>
          <span className="rounded-full bg-felt-950/50 px-3 py-1 text-sm font-bold text-gold-300">{contractLabel(sc.contract)}</span>
        </div>

        <TrickView contract={sc.contract} plays={myPlay} pending={picked ? undefined : 'me'} showWinner={complete} />

        <p className="mt-4 text-lg leading-8 text-white">{sc.prompt}</p>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-bold text-felt-100">أوراقك (اضغط على الورقة):</span>
            {!picked && (
              <button type="button" onClick={() => setShowLegal((v) => !v)} className="text-sm text-gold-300 underline underline-offset-4">
                {showLegal ? 'إخفاء التلميح' : 'تلميح: وش المسموح؟'}
              </button>
            )}
          </div>
          <div className="flex flex-wrap justify-center gap-2 rounded-2xl bg-felt-950/30 p-3">
            {sc.hand.map((c) => {
              const isLegal = legal.includes(c);
              let ring: 'gold' | 'green' | 'red' | 'amber' | undefined;
              if (picked === c) ring = verdict === 'best' ? 'green' : verdict === 'okay' ? 'gold' : 'amber';
              else if (illegal?.card === c) ring = 'red';
              else if (picked && sc.best.includes(c)) ring = 'green';
              const dim = (showLegal && !isLegal) || (!!picked && picked !== c && !sc.best.includes(c));
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => pick(c)}
                  disabled={!!picked}
                  aria-label={`ارمِ ${cardName(c)}`}
                  data-card={c}
                  className="rounded-xl transition enabled:hover:-translate-y-1.5 enabled:active:scale-95"
                >
                  <PlayingCard id={c} size="lg" ring={ring} dim={dim} />
                </button>
              );
            })}
          </div>
        </div>

        {illegal && !picked && (
          <div className="animate-pop mt-4 rounded-2xl border border-rose-400/60 bg-rose-500/10 p-4 leading-8" aria-live="assertive">
            <p className="font-bold text-white">ما يصير ترمي {cardName(illegal.card)} ✋</p>
            <p className="text-felt-50">{illegal.reason}</p>
            <p className="text-sm text-felt-100/80">اختر ورقة ثانية.</p>
          </div>
        )}

        {picked && verdict && (
          <div className={`animate-pop mt-4 rounded-2xl border p-4 leading-8 ${VERDICT[verdict].cls}`} aria-live="polite" data-testid="verdict">
            <p className="font-bold text-white">{VERDICT[verdict].title}</p>
            {complete && winner && (
              <p className="text-felt-50">
                كسب الأكلة: <strong className={ourTeam ? 'text-emerald-300' : 'text-rose-300'}>{SEAT_NAME[winner]}</strong> ({ourTeam ? 'فريقك' : 'الخصم'})، وفيها {trickPoints(myPlay.map((p) => p.card), sc.contract)} نقطة.
              </p>
            )}
            {sc.notes?.[picked] && verdict !== 'best' && <p className="text-felt-50">{sc.notes[picked]}</p>}
            {verdict !== 'best' && <p className="text-felt-50">الأفضل: {sc.best.map(cardName).join(' أو ')}.</p>}
            <p className="text-felt-50">{sc.explanation}</p>
          </div>
        )}
      </Panel>

      <div className="mt-5 flex gap-3">
        {picked && verdict !== 'best' && (
          <button type="button" onClick={reset} className={`${btn.ghost} flex-1`}>
            حاول مرة ثانية
          </button>
        )}
        <button type="button" onClick={next} disabled={!picked} className={`${btn.primary} flex-[2]`}>
          {index + 1 >= scenarios.length ? 'إنهاء' : 'الموقف التالي'} <span aria-hidden>←</span>
        </button>
      </div>
    </div>
  );
}
