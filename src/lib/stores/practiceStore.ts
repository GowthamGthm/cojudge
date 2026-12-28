import { writable } from 'svelte/store';
import { browser } from '$app/environment';
import { writeProgressStorageItem } from '$lib/progressBackup';

export const PRACTICE_KEY = 'cojudge-practice-v1';
export type PracticeProblem = {
    opened?: number; attempted?: number; solved?: number; seconds?: number;
    languages?: string[]; revision?: boolean;
};
export type PracticeData = {
    problems: Record<string, PracticeProblem>;
    days: Record<string, { solved: string[]; seconds: number }>;
    goal: number;
    compact: boolean;
};
const empty = (): PracticeData => ({ problems: {}, days: {}, goal: 3, compact: false });
function parse(raw: string | null): PracticeData {
    try {
        const value = JSON.parse(raw || 'null');
        if (!value || typeof value.problems !== 'object' || !value.problems ||
            typeof value.days !== 'object' || !value.days) return empty();
        return { ...value, goal: Math.max(1, Math.min(100, Number(value.goal) || 3)), compact: value.compact === true };
    } catch { return empty(); }
}
export function practiceDay(time = Date.now()): string {
    const d = new Date(time);
    return [d.getFullYear(), String(d.getMonth() + 1).padStart(2, '0'), String(d.getDate()).padStart(2, '0')].join('-');
}
export function recentDays(count: number, now = Date.now()): string[] {
    const date = new Date(now);
    date.setHours(12, 0, 0, 0);
    const days: string[] = [];
    for (let i = count - 1; i >= 0; i--) {
        const day = new Date(date);
        day.setDate(day.getDate() - i);
        days.push(practiceDay(day.getTime()));
    }
    return days;
}
export function practiceStreak(days: PracticeData['days'], now = Date.now()): number {
    const date = new Date(now);
    date.setHours(12, 0, 0, 0);
    if (!days[practiceDay(date.getTime())]) date.setDate(date.getDate() - 1);
    let streak = 0;
    while (days[practiceDay(date.getTime())]) {
        streak++;
        date.setDate(date.getDate() - 1);
    }
    return streak;
}
const practiceStore = writable<PracticeData>(browser ? parse(localStorage.getItem(PRACTICE_KEY)) : empty());
if (browser) {
    let receiving = false;
    let initialized = false;
    practiceStore.subscribe((value) => {
        if (!initialized) { initialized = true; return; }
        if (!receiving) writeProgressStorageItem(localStorage, PRACTICE_KEY, JSON.stringify(value));
    });
    window.addEventListener('storage', (event) => {
        if (event.key !== PRACTICE_KEY) return;
        receiving = true;
        try { practiceStore.set(parse(event.newValue)); } finally { receiving = false; }
    });
}

export function updatePracticeProblem(id: string, change: (previous: PracticeProblem) => PracticeProblem) {
    if (!browser || !id) return;
    practiceStore.update((data) => ({
        ...data, problems: { ...data.problems, [id]: change(data.problems[id] ?? {}) }
    }));
}
export function openPractice(id: string) {
    updatePracticeProblem(id, (p) => ({ ...p, opened: Date.now() }));
    if (browser) practiceStore.update((data) => {
        const day = practiceDay();
        return { ...data, days: { ...data.days, [day]: data.days[day] ?? { solved: [], seconds: 0 } } };
    });
}
export function attemptPractice(id: string) {
    updatePracticeProblem(id, (p) => ({ ...p, attempted: Date.now() }));
}
export function solvePractice(id: string, language: string) {
    if (!browser) return;
    const now = Date.now();
    const day = practiceDay(now);
    practiceStore.update((data) => {
        const p = data.problems[id] ?? {};
        const daily = data.days[day] ?? { solved: [], seconds: 0 };
        return {
            ...data,
            problems: { ...data.problems, [id]: { ...p, solved: now, attempted: now, languages: [...new Set([...(p.languages ?? []), language])] } },
            days: { ...data.days, [day]: { ...daily, solved: [...new Set([...daily.solved, id])] } }
        };
    });
}
export function addPracticeSeconds(id: string, seconds: number) {
    if (!browser || seconds <= 0) return;
    const day = practiceDay();
    practiceStore.update((data) => {
        const p = data.problems[id] ?? {};
        const daily = data.days[day] ?? { solved: [], seconds: 0 };
        return {
            ...data, problems: { ...data.problems, [id]: { ...p, seconds: (p.seconds ?? 0) + seconds } },
            days: { ...data.days, [day]: { ...daily, seconds: daily.seconds + seconds } }
        };
    });
}
export function setPracticePreferences(patch: Partial<Pick<PracticeData, 'goal' | 'compact'>>) {
    if (browser) practiceStore.update((data) => ({ ...data, ...patch }));
}
export function toggleRevision(id: string) {
    updatePracticeProblem(id, (p) => ({ ...p, revision: !p.revision }));
}
export default practiceStore;
