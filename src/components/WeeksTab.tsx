import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, ShieldCheck } from 'lucide-react';
import { WEEKS } from '../data/planData';

interface WeeksTabProps {
  currentWeek: 1 | 2 | 3 | 4;
  completedMilestones: string[];
  onToggleMilestone: (id: string) => void;
}

export function WeeksTab({
  currentWeek,
  completedMilestones,
  onToggleMilestone,
}: WeeksTabProps) {
  const [expandedWeek, setExpandedWeek] = useState<number>(currentWeek);

  return (
    <div className="space-y-4">
      <section className="px-1 pt-2 pb-1">
        <h1 className="text-[28px] font-bold tracking-tight">План по неделям</h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
          Плавный переход от 1100–1200 к 1350–1400 ккал без качелей и срывов
        </p>
      </section>

      <div className="space-y-3">
        {WEEKS.map((week) => {
          const isOpen = expandedWeek === week.weekNumber;
          const isCurrent = week.weekNumber === currentWeek;
          const doneCount = week.milestones.filter((m) =>
            completedMilestones.includes(m.id),
          ).length;

          return (
            <div
              key={week.weekNumber}
              className="oneui-card overflow-hidden"
              style={{
                borderColor: isCurrent ? 'rgba(62,130,247,0.45)' : 'var(--border)',
              }}
            >
              <button
                type="button"
                onClick={() => setExpandedWeek(isOpen ? 0 : week.weekNumber)}
                className="flex w-full items-center justify-between gap-3 p-5 text-left"
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-semibold">{week.title}</span>
                    {isCurrent && (
                      <span
                        className="rounded-full px-2 py-0.5 text-[11px] font-semibold"
                        style={{ backgroundColor: 'var(--accent-soft)', color: 'var(--accent)' }}
                      >
                        Сейчас
                      </span>
                    )}
                  </div>
                  <div className="mt-1 text-xs" style={{ color: 'var(--muted)' }}>
                    {week.subtitle} · {week.corridor} · {doneCount}/{week.milestones.length}
                  </div>
                </div>
                {isOpen ? (
                  <ChevronUp className="h-5 w-5 shrink-0" style={{ color: 'var(--muted)' }} />
                ) : (
                  <ChevronDown className="h-5 w-5 shrink-0" style={{ color: 'var(--muted)' }} />
                )}
              </button>

              {isOpen && (
                <div
                  className="space-y-4 border-t px-5 pt-4 pb-5"
                  style={{ borderColor: 'var(--border)' }}
                >
                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
                      Правила недели
                    </div>
                    <ul className="space-y-2 text-sm leading-relaxed">
                      {week.rules.map((rule) => (
                        <li key={rule} className="flex items-start gap-2">
                          <span style={{ color: 'var(--accent)' }}>•</span>
                          <span>{rule}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <div className="mb-2 text-xs font-semibold uppercase tracking-wide" style={{ color: 'var(--muted)' }}>
                      Контрольные шаги
                    </div>
                    <div className="space-y-2">
                      {week.milestones.map((ms) => {
                        const done = completedMilestones.includes(ms.id);
                        return (
                          <button
                            key={ms.id}
                            type="button"
                            onClick={() => onToggleMilestone(ms.id)}
                            className="flex w-full items-start gap-3 rounded-2xl p-3 text-left transition active:scale-[0.99]"
                            style={{
                              backgroundColor: done ? 'var(--mint-soft)' : 'var(--surface-2)',
                            }}
                          >
                            <span
                              className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border"
                              style={{
                                backgroundColor: done ? 'var(--mint)' : 'transparent',
                                borderColor: done ? 'var(--mint)' : 'var(--muted)',
                              }}
                            >
                              {done && <Check className="h-3.5 w-3.5 text-black" strokeWidth={3} />}
                            </span>
                            <span className="text-sm leading-snug">{ms.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div
                    className="flex items-start gap-2.5 rounded-2xl p-3.5 text-xs leading-relaxed"
                    style={{ backgroundColor: 'var(--accent-soft)' }}
                  >
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" style={{ color: 'var(--accent)' }} />
                    <div>
                      <span className="font-semibold">Критерий недели: </span>
                      <span>{week.successCriterion}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
