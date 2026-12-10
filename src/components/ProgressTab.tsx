import { AlertTriangle, Download, Moon, Sun, Upload } from 'lucide-react';
import { useRef, type ChangeEvent } from 'react';
import { RED_FLAGS } from '../data/planData';
import { addDaysToDateStr, type VanyaPlanState } from '../utils/storage';

interface ProgressTabProps {
  state: VanyaPlanState;
  todayStr: string;
  onChangeStartDate: (date: string) => void;
  onToggleTheme: () => void;
  onImportState: (next: VanyaPlanState) => void;
}

export function ProgressTab({
  state,
  todayStr,
  onChangeStartDate,
  onToggleTheme,
  onImportState,
}: ProgressTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const daysList = Array.from({ length: 30 }, (_, idx) => {
    const dateStr = addDaysToDateStr(state.startDate, idx);
    const progress = state.days[dateStr];
    return {
      dayNumber: idx + 1,
      dateStr,
      outcome: progress?.outcome,
      checkedCount: progress?.checkedIds.length ?? 0,
      isToday: dateStr === todayStr,
    };
  });

  const smoothCount = daysList.filter((d) => d.outcome === 'smooth').length;
  const supportedCount = daysList.filter((d) => d.outcome === 'hard_supported').length;
  const calmBingeCount = daysList.filter((d) => d.outcome === 'binge_calm').length;

  function handleExport() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vanya-plan-backup-${todayStr}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    file.text().then((txt) => {
      try {
        const parsed = JSON.parse(txt) as VanyaPlanState;
        if (parsed && typeof parsed.startDate === 'string' && typeof parsed.days === 'object') {
          onImportState(parsed);
        }
      } catch {
        // Ignore invalid backup file
      }
    });
    e.target.value = '';
  }

  return (
    <div className="space-y-4">
      <section className="px-1 pt-2 pb-1">
        <h1 className="text-[28px] font-bold tracking-tight">30 дней и итоги</h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--muted)' }}>
          Прогресс по дням, дата старта плана и важные ориентиры по здоровью
        </p>
      </section>

      {/* Summary Counters */}
      <section className="grid grid-cols-3 gap-2.5">
        <div className="oneui-card p-4 text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--mint)' }}>
            {smoothCount}
          </div>
          <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>
            Ровных дней
          </div>
        </div>
        <div className="oneui-card p-4 text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--accent)' }}>
            {supportedCount}
          </div>
          <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>
            Поддержал
          </div>
        </div>
        <div className="oneui-card p-4 text-center">
          <div className="text-2xl font-bold" style={{ color: 'var(--amber)' }}>
            {calmBingeCount}
          </div>
          <div className="mt-1 text-[11px]" style={{ color: 'var(--muted)' }}>
            Без наказания
          </div>
        </div>
      </section>

      {/* 30-Day Calendar Grid */}
      <section className="oneui-card space-y-3 p-5">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-semibold">Сетка 30 дней</h2>
          <span className="text-xs" style={{ color: 'var(--muted)' }}>
            старт {state.startDate}
          </span>
        </div>

        <div className="grid grid-cols-6 gap-2">
          {daysList.map((d) => {
            let bg = 'var(--surface-2)';
            let color = 'var(--muted)';
            if (d.outcome === 'smooth') {
              bg = 'var(--mint-soft)';
              color = 'var(--mint)';
            } else if (d.outcome === 'hard_supported') {
              bg = 'var(--accent-soft)';
              color = 'var(--accent)';
            } else if (d.outcome === 'binge_calm') {
              bg = 'var(--amber-soft)';
              color = 'var(--amber)';
            } else if (d.checkedCount > 0) {
              color = 'var(--text)';
            }

            return (
              <div
                key={d.dateStr}
                className="flex h-10 flex-col items-center justify-center rounded-2xl text-xs font-semibold"
                style={{
                  backgroundColor: bg,
                  color,
                  border: d.isToday ? '1.5px solid var(--accent)' : '1px solid transparent',
                }}
              >
                {d.dayNumber}
              </div>
            );
          })}
        </div>
      </section>

      {/* Red Flags */}
      <section className="oneui-card space-y-2.5 p-5">
        <div className="flex items-center gap-2">
          <AlertTriangle className="h-4 w-4" style={{ color: 'var(--coral)' }} />
          <h2 className="text-base font-semibold">Когда подключить врача / психолога</h2>
        </div>
        <ul className="space-y-2 text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>
          {RED_FLAGS.map((flag) => (
            <li key={flag} className="flex items-start gap-2">
              <span style={{ color: 'var(--coral)' }}>•</span>
              <span>{flag}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Settings & Backup */}
      <section className="oneui-card space-y-4 p-5">
        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Дата старта 30-дневного плана</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              Неделя и день считаются от этой даты
            </div>
          </div>
          <input
            type="date"
            value={state.startDate}
            onChange={(e) => {
              if (e.target.value) onChangeStartDate(e.target.value);
            }}
            className="rounded-xl px-3 py-1.5 text-xs outline-none"
            style={{
              backgroundColor: 'var(--surface-2)',
              border: '1px solid var(--border)',
              color: 'var(--text)',
            }}
          />
        </div>

        <div className="flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold">Тема One UI</div>
            <div className="text-xs" style={{ color: 'var(--muted)' }}>
              {state.theme === 'dark' ? 'AMOLED Тёмная' : 'Светлая'}
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition active:scale-95"
            style={{ backgroundColor: 'var(--surface-2)' }}
          >
            {state.theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span>Переключить</span>
          </button>
        </div>

        <div className="flex gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleExport}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-semibold transition active:scale-95"
            style={{ backgroundColor: 'var(--surface-2)' }}
          >
            <Download className="h-4 w-4" />
            <span>Скачать JSON</span>
          </button>
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex flex-1 items-center justify-center gap-2 rounded-2xl py-2.5 text-xs font-semibold transition active:scale-95"
            style={{ backgroundColor: 'var(--surface-2)' }}
          >
            <Upload className="h-4 w-4" />
            <span>Загрузить JSON</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="application/json"
            onChange={handleImport}
            className="hidden"
          />
        </div>
      </section>
    </div>
  );
}
