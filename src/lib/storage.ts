export interface Daily {
  date: string;
  fortune: string;
  numbers: string;
}

export interface HistoryEntry {
  date: string;
  fortune: string;
  numbers: string;
}

export function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getDaily(): Daily | null {
  try {
    const raw = localStorage.getItem('fc-daily');
    return raw ? (JSON.parse(raw) as Daily) : null;
  } catch {
    return null;
  }
}

export function saveDaily(d: Daily): void {
  localStorage.setItem('fc-daily', JSON.stringify(d));
}

export function getHistory(): HistoryEntry[] {
  try {
    const raw = localStorage.getItem('fc-history');
    return raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
  } catch {
    return [];
  }
}

export function addHistory(e: HistoryEntry): HistoryEntry[] {
  const next = [e, ...getHistory()].slice(0, 20);
  localStorage.setItem('fc-history', JSON.stringify(next));
  return next;
}

export function deleteHistoryAt(index: number): HistoryEntry[] {
  const next = getHistory().filter((_, i) => i !== index);
  localStorage.setItem('fc-history', JSON.stringify(next));
  return next;
}

export function clearHistory(): void {
  localStorage.removeItem('fc-history');
}
