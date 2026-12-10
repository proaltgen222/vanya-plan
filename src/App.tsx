import { CalendarDays, CheckSquare, MessageSquareHeart, TrendingUp } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PhrasesTab } from './components/PhrasesTab';
import { ProgressTab } from './components/ProgressTab';
import { TodayTab } from './components/TodayTab';
import { WeeksTab } from './components/WeeksTab';
import {
  getLocalDateStr,
  getPlanDayNumber,
  getWeekNumberForDay,
  loadPlanState,
  savePlanState,
  type DayOutcome,
  type VanyaPlanState,
} from './utils/storage';

type TabKey = 'today' | 'weeks' | 'phrases' | 'progress';

export function App() {
  const [tab, setTab] = useState<TabKey>('today');
  const [todayStr] = useState<string>(() => getLocalDateStr());
  const [state, setState] = useState<VanyaPlanState>(() => loadPlanState());

  useEffect(() => {
    document.documentElement.dataset.theme = state.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', state.theme === 'dark' ? '#000000' : '#f2f2f5');
    }
    savePlanState(state);
  }, [state]);

  const dayNumber = getPlanDayNumber(state.startDate, todayStr);
  const weekNumber = getWeekNumberForDay(dayNumber);
  const todayProgress = state.days[todayStr] ?? { checkedIds: [] };

  function handleToggleChecklist(itemId: string) {
    setState((prev) => {
      const current = prev.days[todayStr] ?? { checkedIds: [] };
      const exists = current.checkedIds.includes(itemId);
      const nextIds = exists
        ? current.checkedIds.filter((id) => id !== itemId)
        : [...current.checkedIds, itemId];
      return {
        ...prev,
        days: {
          ...prev.days,
          [todayStr]: { ...current, checkedIds: nextIds },
        },
      };
    });
  }

  function handleSetOutcome(outcome: DayOutcome) {
    setState((prev) => {
      const current = prev.days[todayStr] ?? { checkedIds: [] };
      return {
        ...prev,
        days: {
          ...prev.days,
          [todayStr]: {
            ...current,
            outcome: current.outcome === outcome ? undefined : outcome,
          },
        },
      };
    });
  }

  function handleToggleMilestone(id: string) {
    setState((prev) => {
      const exists = prev.completedMilestones.includes(id);
      return {
        ...prev,
        completedMilestones: exists
          ? prev.completedMilestones.filter((m) => m !== id)
          : [...prev.completedMilestones, id],
      };
    });
  }

  function handleToggleProtein(id: string) {
    setState((prev) => {
      const exists = prev.proteinStockIds.includes(id);
      return {
        ...prev,
        proteinStockIds: exists
          ? prev.proteinStockIds.filter((p) => p !== id)
          : [...prev.proteinStockIds, id],
      };
    });
  }

  const navItems: { id: TabKey; label: string; icon: typeof CheckSquare }[] = [
    { id: 'today', label: 'Сегодня', icon: CheckSquare },
    { id: 'weeks', label: 'Недели', icon: CalendarDays },
    { id: 'phrases', label: 'Фразы', icon: MessageSquareHeart },
    { id: 'progress', label: 'Итоги', icon: TrendingUp },
  ];

  return (
    <div className="oneui-shell mx-auto max-w-md">
      {tab === 'today' && (
        <TodayTab
          dayNumber={dayNumber}
          weekNumber={weekNumber}
          dayProgress={todayProgress}
          proteinCount={state.proteinStockIds.length}
          onToggleChecklist={handleToggleChecklist}
          onSetOutcome={handleSetOutcome}
          onOpenPhrases={() => setTab('phrases')}
        />
      )}

      {tab === 'weeks' && (
        <WeeksTab
          currentWeek={weekNumber}
          completedMilestones={state.completedMilestones}
          onToggleMilestone={handleToggleMilestone}
        />
      )}

      {tab === 'phrases' && (
        <PhrasesTab
          proteinStockIds={state.proteinStockIds}
          onToggleProtein={handleToggleProtein}
        />
      )}

      {tab === 'progress' && (
        <ProgressTab
          state={state}
          todayStr={todayStr}
          onChangeStartDate={(startDate) => setState((prev) => ({ ...prev, startDate }))}
          onToggleTheme={() =>
            setState((prev) => ({ ...prev, theme: prev.theme === 'dark' ? 'light' : 'dark' }))
          }
          onImportState={(next) => setState(next)}
        />
      )}

      {/* One UI 9 Floating Pill Bottom Navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 flex justify-center px-4"
        style={{ paddingBottom: 'max(14px, env(safe-area-inset-bottom))' }}
      >
        <div className="oneui-pill-nav grid w-full max-w-md grid-cols-4 gap-1 rounded-full p-1.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className="flex flex-col items-center justify-center gap-0.5 rounded-full py-2 text-[11px] font-semibold transition active:scale-95"
                style={{
                  backgroundColor: active ? 'var(--accent-soft)' : 'transparent',
                  color: active ? 'var(--accent)' : 'var(--muted)',
                }}
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
}

export default App;
