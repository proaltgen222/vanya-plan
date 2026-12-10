export type DayOutcome = 'smooth' | 'hard_supported' | 'binge_calm';
export type ThemeMode = 'dark' | 'light';

export interface DayProgress {
  checkedIds: string[];
  outcome?: DayOutcome;
  note?: string;
}

export interface VanyaPlanState {
  version: number;
  startDate: string; // YYYY-MM-DD
  theme: ThemeMode;
  days: Record<string, DayProgress>;
  completedMilestones: string[];
  proteinStockIds: string[];
}

const STORAGE_KEY = 'vanya_plan_oneui_v1';

export function getLocalDateStr(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getPlanDayNumber(startDate: string, todayStr = getLocalDateStr()): number {
  const start = new Date(`${startDate}T00:00:00`);
  const today = new Date(`${todayStr}T00:00:00`);
  if (Number.isNaN(start.getTime()) || Number.isNaN(today.getTime())) {
    return 1;
  }
  const diffDays = Math.floor((today.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  return Math.max(1, Math.min(30, diffDays));
}

export function getWeekNumberForDay(dayNumber: number): 1 | 2 | 3 | 4 {
  if (dayNumber <= 7) return 1;
  if (dayNumber <= 14) return 2;
  if (dayNumber <= 21) return 3;
  return 4;
}

export function addDaysToDateStr(dateStr: string, offset: number): string {
  const d = new Date(`${dateStr}T00:00:00`);
  d.setDate(d.getDate() + offset);
  return getLocalDateStr(d);
}

export function createInitialState(): VanyaPlanState {
  return {
    version: 1,
    startDate: getLocalDateStr(),
    theme: 'dark',
    days: {},
    completedMilestones: [],
    proteinStockIds: [],
  };
}

export function loadPlanState(): VanyaPlanState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createInitialState();
    const parsed = JSON.parse(raw) as Partial<VanyaPlanState>;
    return {
      version: 1,
      startDate:
        typeof parsed.startDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(parsed.startDate)
          ? parsed.startDate
          : getLocalDateStr(),
      theme: parsed.theme === 'light' ? 'light' : 'dark',
      days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {},
      completedMilestones: Array.isArray(parsed.completedMilestones)
        ? parsed.completedMilestones
        : [],
      proteinStockIds: Array.isArray(parsed.proteinStockIds) ? parsed.proteinStockIds : [],
    };
  } catch {
    return createInitialState();
  }
}

export function savePlanState(state: VanyaPlanState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors
  }
}
