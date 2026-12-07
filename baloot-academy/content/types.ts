import type { CardId, Contract, Mode } from '@/lib/cards';

/** Building blocks a lesson step can be made of. Rendered by components/LessonBlocks.tsx */
export type Block =
  | { type: 'text'; text: string }
  | { type: 'list'; items: string[] }
  | { type: 'cards'; cards: CardId[]; caption?: string; labels?: boolean; highlight?: CardId[] }
  | { type: 'suits' }
  | { type: 'ranking'; mode: Mode; caption?: string }
  | { type: 'table'; head: string[]; rows: string[][] }
  | { type: 'trick'; contract: Contract; plays: { who: Seat; card: CardId }[]; caption?: string }
  | { type: 'seats' }
  | { type: 'note'; tone: 'tip' | 'warn' | 'variation'; text: string };

export type Seat = 'me' | 'right' | 'partner' | 'left';

export interface LessonStep {
  title: string;
  blocks: Block[];
}

export interface Lesson {
  id: string;
  number: number;
  title: string;
  summary: string;
  emoji: string;
  steps: LessonStep[];
}

export interface QuizQuestion {
  question: string;
  cards?: CardId[];
  options: string[];
  answer: number;
  /** Shown after answering, whether right or wrong. */
  explanation: string;
  /** Optional note for specific wrong options. */
  whyWrong?: Record<number, string>;
}

export interface Quiz {
  lessonId: string;
  questions: QuizQuestion[];
}

export interface Scenario {
  id: string;
  title: string;
  contract: Contract;
  /** Cards already on the table this trick, in play order. */
  plays: { who: Seat; card: CardId }[];
  hand: CardId[];
  prompt: string;
  best: CardId[];
  /** Legal cards that are acceptable but not the best choice. */
  okay?: CardId[];
  explanation: string;
  /** Extra feedback for specific cards. */
  notes?: Partial<Record<CardId, string>>;
}
