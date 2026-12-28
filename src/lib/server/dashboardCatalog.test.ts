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
});
