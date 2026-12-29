import { beforeEach, describe, expect, it, vi } from 'vitest';

const mocks = vi.hoisted(() => ({
    loadProblems: vi.fn(),
    exam: false
}));

vi.mock('$lib/server/courseCatalog', () => ({
    loadAllCourses: async () => [{
        id: 'course',
        info: { title: 'Course', 'problems-of-category': {} }
    }],
    loadCoreCourses: async () => [],
    loadAllProblemSummaries: mocks.loadProblems,
    selectCourse: (courses: any[]) => courses[0],
    orderProblemsForCourse: (_info: unknown, problems: unknown[]) => problems
}));
vi.mock('$lib/server/contentPaths', () => ({
    ensureUserContentSeeded: async () => {},
    getContentRoot: () => 'test-dashboard-root',
    getCourseSources: async () => ({}),
    getProblemSources: async () => ({ p: 'bundled' })
}));
vi.mock('$lib/server/plugins', () => ({
    getInstalled: () => false,
    pluginForCourse: () => null
}));
vi.mock('$lib/server/examMode', () => ({ isExamModeEnabled: () => mocks.exam }));

describe('dashboard catalog cache', () => {
    beforeEach(() => {
        mocks.exam = false;
        mocks.loadProblems.mockReset();
        mocks.loadProblems.mockResolvedValue([{ id: 'p', title: 'Problem' }]);
    });

    it('shares an initial load and only reloads on explicit refresh', async () => {
        const { getDashboardCatalog, getDashboardView } = await import('./dashboardCatalog');
        await Promise.all([getDashboardCatalog(true), getDashboardCatalog(true)]);
        await getDashboardView('course');
        await getDashboardView('course');
        expect(mocks.loadProblems).toHaveBeenCalledTimes(1);
        await getDashboardCatalog(true);
        expect(mocks.loadProblems).toHaveBeenCalledTimes(2);
    });

    it('keeps the previous snapshot on refresh failure and separates exam mode', async () => {
        const { getDashboardCatalog } = await import('./dashboardCatalog');
        const previous = await getDashboardCatalog();
        mocks.loadProblems.mockRejectedValueOnce(new Error('failed'));
        await expect(getDashboardCatalog(true)).rejects.toThrow('failed');
        expect(await getDashboardCatalog()).toBe(previous);
        mocks.exam = true;
        const exam = await getDashboardCatalog();
        expect(exam).not.toBe(previous);
        expect(exam.problemSources).toEqual({});
    });

    it('rebuilds immediately after content changes and changes the client revision', async () => {
        const { getDashboardView, refreshDashboardAfterContentChange } = await import('./dashboardCatalog');
        const before = await getDashboardView('course');
        mocks.loadProblems.mockResolvedValue([{ id: 'new', title: 'New problem' }]);
        expect(await refreshDashboardAfterContentChange()).toBe(true);
        const after = await getDashboardView('course');
        expect(after.dashboardRevision).not.toBe(before.dashboardRevision);
        expect(after.allProblems.map((p: { id: string }) => p.id)).toEqual(['new']);
    });

    it('does not publish an older load after a content change', async () => {
        const { getDashboardCatalog, refreshDashboardAfterContentChange } = await import('./dashboardCatalog');
        let finishOld!: (value: unknown[]) => void;
        mocks.loadProblems.mockImplementationOnce(() => new Promise((resolve) => { finishOld = resolve; }));
        const old = getDashboardCatalog(true);
        await vi.waitFor(() => expect(finishOld).toBeTypeOf('function'));
        mocks.loadProblems.mockResolvedValue([{ id: 'new', title: 'New problem' }]);
        await refreshDashboardAfterContentChange();
        finishOld([{ id: 'old', title: 'Old problem' }]);
        await old;
        const current = await getDashboardCatalog();
        expect(current.allProblems.map((p: { id: string }) => p.id)).toEqual(['new']);
    });
});
