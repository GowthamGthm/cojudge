import {
    loadAllCourses,
    loadAllProblemSummaries,
    loadCoreCourses,
    orderProblemsForCourse,
    selectCourse
} from '$lib/server/courseCatalog';
import {
    ensureUserContentSeeded,
    getContentRoot,
    getCourseSources,
    getProblemSources
} from '$lib/server/contentPaths';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { getInstalled, pluginForCourse } from '$lib/server/plugins';

import { isExamModeEnabled } from '$lib/server/examMode';
import { buildCoursePatternIndex, resolveCoursePatterns } from '$lib/coursePatternTags';

/** Packs that used to ship bundled with Cojudge and are now plugins. */
const MOVED_OUT_PACKS = [
    { id: 'basic-50', name: 'Basic 50' },
    { id: 'neetcode-250', name: 'NeetCode 250' },
    { id: 'leetcode-1000', name: 'LeetCode 1000' }
];

// Limit simultaneous filesystem comparisons on large installed packs.
async function loadProblemSources(ids: string[]) {
    const sources: Record<string, 'custom' | 'modified' | 'bundled'> = {};
    for (let i = 0; i < ids.length; i += 32) {
        Object.assign(sources, await getProblemSources(ids.slice(i, i + 32)));
    }
    return sources;
}

async function loadCatalog(examMode: boolean) {
    // Existing installs (content folder seeded before) that used to get
    // these packs bundled are offered the plugins once (client dismisses).
    const isExistingInstall = existsSync(path.join(getContentRoot(), '.cojudge-seed.json'));
    const suggestedPlugins = isExistingInstall
        ? MOVED_OUT_PACKS.filter((p) => !getInstalled(p.id))
        : [];
    await ensureUserContentSeeded();
    // Courses from ~/cojudge, enabled plugins and the bundled copy.
    const [courses, coreCourses] = await Promise.all([loadAllCourses(), loadCoreCourses()]);
    // Hidden built-in sets, so the home page can offer to turn one back on
    // when none are left (see the empty state in AppHome).
    const disabledCourses = coreCourses
        .filter((course) => !course.enabled)
        .map((course) => ({ id: course.id, title: course.title }));
    // Core courses first, then plugin courses (e.g. the LeetCode 1000 archive).
    const pluginCourse = new Set(courses.filter((c) => pluginForCourse(c.id)).map((c) => c.id));
    courses.sort((a, b) =>
        Number(pluginCourse.has(a.id)) - Number(pluginCourse.has(b.id)) || a.id.localeCompare(b.id));

    const coursePatternIndex = buildCoursePatternIndex(courses);
    const allProblems = (await loadAllProblemSummaries()).map((problem) => ({
        ...problem,
        patterns: resolveCoursePatterns(problem.id, problem.category, problem.patterns, coursePatternIndex)
    }));
    const [courseSources, problemSources] = examMode
        ? [{}, {}] as Array<Record<string, 'custom' | 'modified' | 'bundled'>>
        : await Promise.all([
            getCourseSources(courses.map((course) => course.id)),
            loadProblemSources(allProblems.map((problem) => problem.id))
        ]);
    const sortedProblems = allProblems
        .map((problem) => ({ ...problem, source: problemSources[problem.id] }))
        .toSorted((a, b) => (a.title || '').localeCompare(b.title || ''));
    // Course definitions can reuse the same problem across multiple sets.
    // Keep membership by full problem ID so each set can be filtered independently.
    const knownIds = new Set(allProblems.map((problem) => problem.id));
    const problemSetIds: Record<string, string[]> = {};
    for (const course of courses) {
        const ids = new Set(Object.values(course.info['problems-of-category']).flat());
        for (const id of ids) {
            if (!knownIds.has(id)) continue;
            (problemSetIds[id] ??= []).push(course.id);
        }
    }
    return {
        courses,
        disabledCourses,
        allProblems,
        sortedProblems,
        problemSetIds,
        problemSources,
        courseSummaries: courses.map((course) => ({
            id: course.id, title: course.info.title, source: courseSources[course.id] ?? 'bundled'
        })),
        contentDir: getContentRoot(),
        suggestedPlugins
    };
}

type Catalog = Awaited<ReturnType<typeof loadCatalog>>;

// Separate exam-mode snapshots so a cached normal catalog cannot leak hints.
const snapshots = new Map<string, Catalog>();
const pending = new Map<string, Promise<Catalog>>();
let revision = randomUUID();

function catalogKey() {
    return JSON.stringify([getContentRoot(), isExamModeEnabled()]);
}

export function getDashboardCatalog(refresh = false): Promise<Catalog> {
    const key = catalogKey();
    const existing = snapshots.get(key);
    if (!refresh && existing) return Promise.resolve(existing);
    const inFlight = pending.get(key);
    if (inFlight) return inFlight;
    const examMode = isExamModeEnabled();
    const startedAtRevision = revision;
    const loading = loadCatalog(examMode).then((catalog) => {
        if (revision === startedAtRevision) snapshots.set(key, catalog);
        return catalog;
    }).finally(() => { if (pending.get(key) === loading) pending.delete(key); });
    pending.set(key, loading);
    return loading;
}

// Drop both exam-mode snapshots immediately. A load started before the change
// must never publish its older data after the new load completes.
export function refreshDashboardAfterContentChange(): Promise<boolean> {
    revision = randomUUID();
    snapshots.clear();
    pending.clear();
    return getDashboardCatalog(true).then(() => true, (error) => {
        console.error('Could not refresh the dashboard after a content change', error);
        return false;
    });
}

export async function getDashboardView(courseId: string | null | undefined) {
    let currentRevision: string;
    let catalog: Catalog;
    do {
        currentRevision = revision;
        catalog = await getDashboardCatalog();
    } while (currentRevision !== revision);
    const selectedCourse = selectCourse(catalog.courses, courseId);
    const problems = selectedCourse
        ? orderProblemsForCourse(selectedCourse.info, catalog.allProblems)
        : [];
    return {
        dashboardRevision: currentRevision,
        courses: catalog.courseSummaries,
        disabledCourses: catalog.disabledCourses,
        selectedCourseId: selectedCourse?.id ?? null,
        selectedCourseInfo: selectedCourse?.info ?? null,
        problems: problems.map((problem) => ({
            ...problem, source: catalog.problemSources[problem.id] ?? 'bundled'
        })),
        allProblems: catalog.sortedProblems,
        problemSetIds: catalog.problemSetIds,
        contentDir: catalog.contentDir,
        suggestedPlugins: catalog.suggestedPlugins
    };
}
