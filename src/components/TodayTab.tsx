import { Check, ExternalLink, HeartHandshake, MessageCircleHeart, ShoppingBasket } from 'lucide-react';
import { DAILY_CHECKLIST, PROTEIN_STOCK, WEEKS } from '../data/planData';
import type { DayOutcome, DayProgress } from '../utils/storage';

interface TodayTabProps {
  dayNumber: number;
  weekNumber: 1 | 2 | 3 | 4;
  dayProgress: DayProgress;
  proteinCount: number;
  onToggleChecklist: (itemId: string) => void;
  onSetOutcome: (outcome: DayOutcome) => void;
  onOpenPhrases: () => void;
}

const OUTCOME_OPTIONS: { id: DayOutcome; label: string; color: string; bg: string }[] = [
  { id: 'smooth', label: 'Ровный день', color: 'var(--mint)', bg: 'var(--mint-soft)' },
  { id: 'hard_supported', label: 'Тяжело, но поддержал', color: 'var(--accent)', bg: 'var(--accent-soft)' },
  { id: 'binge_calm', label: 'Срыв без наказания', color: 'var(--amber)', bg: 'var(--amber-soft)' },
];

export function TodayTab({
  dayNumber,
  weekNumber,
  dayProgress,
  proteinCount,
  onToggleChecklist,
  onSetOutcome,
  onOpenPhrases,
}: TodayTabProps) {
  const currentWeek = WEEKS.find((w) => w.weekNumber === weekNumber) ?? WEEKS[0];
  const checkedCount = dayProgress.checkedIds.length;

  return (
    <div className="space-y-4">
      {/* One UI Viewing Area Header */}
      <section className="px-1 pt-2 pb-1">
        <div className="flex items-center justify-between gap-2">
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
          >
            Неделя {weekNumber} из 4 · День {dayNumber} / 30
          </span>
          <span
            className="rounded-full px-3 py-1 text-xs font-semibold"
            style={{ backgroundColor: 'var(--mint-soft)', color: 'var(--mint)' }}
          >
            {currentWeek.corridor}
          </span>
        </div>
        <h1 className="mt-3 text-[28px] font-bold leading-tight tracking-tight">
          {currentWeek.title.replace(/^Неделя \d · /, '')}
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed" style={{ color: 'var(--muted)' }}>
          {currentWeek.focus}
        </p>
      </section>

      {/* Prominent «рядом» Action Card */}
      <a
        href="https://whisper-2k21.netlify.app"
        target="_blank"
        rel="noopener noreferrer"
        className="oneui-card flex items-center justify-between gap-3 p-4 transition active:scale-[0.98]"
        style={{
          background:
            'linear-gradient(135deg, rgba(62,130,247,0.18), rgba(255,123,137,0.16))',
          borderColor: 'rgba(62,130,247,0.35)',
        }}
      >
        <div className="flex min-w-0 items-center gap-3.5">
          <div
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
            style={{ backgroundColor: 'var(--surface)' }}
          >
            <MessageCircleHeart className="h-5 w-5" style={{ color: 'var(--coral)' }} />
          </div>
          <div className="min-w-0">
            <div className="text-sm font-semibold">Открыть «рядом»</div>
            <div className="truncate text-xs" style={{ color: 'var(--muted)' }}>
              написать настеньке · код: пиписечка
            </div>
          </div>
        </div>
        <ExternalLink className="h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
      </a>

      {/* Daily Checklist for Vanya */}
      <section className="oneui-card p-5">
        <div className="mb-3 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <HeartHandshake className="h-4 w-4" style={{ color: 'var(--accent)' }} />
            <h2 className="text-base font-semibold">Твой чек-лист на сегодня</h2>
          </div>
          <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
            {checkedCount} / {DAILY_CHECKLIST.length}
          </span>
        </div>

        <div className="space-y-2.5">
          {DAILY_CHECKLIST.map((item) => {
            const done = dayProgress.checkedIds.includes(item.id);
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onToggleChecklist(item.id)}
                className="flex w-full items-start gap-3 rounded-2xl p-3 text-left transition active:scale-[0.99]"
                style={{
                  backgroundColor: done ? 'var(--mint-soft)' : 'var(--surface-2)',
                }}
              >
                <span
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition"
                  style={{
                    backgroundColor: done ? 'var(--mint)' : 'transparent',
                    borderColor: done ? 'var(--mint)' : 'var(--muted)',
                  }}
                >
                  {done && <Check className="h-3.5 w-3.5 text-black" strokeWidth={3} />}
                </span>
                <div className="min-w-0">
                  <div
                    className="text-sm font-medium leading-snug"
                    style={{
                      color: 'var(--text)',
                      textDecoration: done ? 'line-through' : 'none',
                      opacity: done ? 0.78 : 1,
                    }}
                  >
                    {item.title}
                  </div>
                  <div className="mt-0.5 text-xs leading-snug" style={{ color: 'var(--muted)' }}>
                    {item.hint}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Day Outcome Selector */}
      <section className="oneui-card p-5">
        <h2 className="mb-3 text-base font-semibold">Как прошёл день</h2>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {OUTCOME_OPTIONS.map((opt) => {
            const active = dayProgress.outcome === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSetOutcome(opt.id)}
                className="rounded-2xl px-3.5 py-3 text-xs font-semibold transition active:scale-[0.98]"
                style={{
                  backgroundColor: active ? opt.bg : 'var(--surface-2)',
                  color: active ? opt.color : 'var(--muted)',
                  border: active ? `1px solid ${opt.color}` : '1px solid transparent',
                }}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </section>

      {/* Quick Fridge Stock Status */}
      <button
        type="button"
        onClick={onOpenPhrases}
        className="oneui-card flex w-full items-center justify-between gap-3 p-4 text-left transition active:scale-[0.98]"
      >
        <div className="flex items-center gap-3">
          <div
            className="flex h-10 w-10 items-center justify-center rounded-2xl"
            style={{ backgroundColor: 'var(--surface-2)' }}
          >
            <ShoppingBasket className="h-5 w-5" style={{ color: 'var(--mint)' }} />
          </div>
          <div>
            <div className="text-sm font-semibold">Белковый запас дома</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              отмечено {proteinCount} из {PROTEIN_STOCK.length} продуктов
            </div>
          </div>
        </div>
        <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
          Открыть →
        </span>
      </button>
    </div>
  );
}
