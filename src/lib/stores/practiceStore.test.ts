import { beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { get } from 'svelte/store';

vi.mock('$app/environment', () => ({ browser: true }));
let mod: typeof import('./practiceStore');
beforeAll(async () => {
    const storage = new Map<string, string>();
    vi.stubGlobal('localStorage', {
        getItem: (key: string) => storage.get(key) ?? null,
        setItem: (key: string, value: string) => storage.set(key, value),
        removeItem: (key: string) => storage.delete(key),
        key: (index: number) => [...storage.keys()][index] ?? null,
        get length() { return storage.size; }
    });
    vi.stubGlobal('window', { addEventListener: vi.fn() });
    vi.stubGlobal('sessionStorage', { getItem: () => null, removeItem: vi.fn(), setItem: vi.fn() });
    mod = await import('./practiceStore');
});
beforeEach(() => {
    mod.default.set({ problems: {}, days: {}, goal: 3, compact: false });
});
describe('practice activity', () => {
    it('tracks accepted languages and counts each problem once per day', () => {
        mod.solvePractice('two-sum', 'java');
        mod.solvePractice('two-sum', 'python');
        const data = get(mod.default);
        expect(data.problems['two-sum'].languages).toEqual(['java', 'python']);
        expect(data.days[mod.practiceDay()].solved).toEqual(['two-sum']);
    });
    it('tracks revision, time and consecutive practice days', () => {
        mod.openPractice('p');
        mod.attemptPractice('p');
        mod.addPracticeSeconds('p', 90);
        mod.toggleRevision('p');
        const data = get(mod.default);
        expect(data.problems.p).toMatchObject({ seconds: 90, revision: true });
        expect(data.problems.p.attempted).toBeTruthy();
        const days = mod.recentDays(3);
        expect(mod.practiceStreak(Object.fromEntries(days.map((day) => [day, { solved: [], seconds: 0 }])))).toBe(3);
    });
});
