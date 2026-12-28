import { patternId, resolvePatterns } from './algorithmPatterns';

// Course sections are sometimes broad topics. Only map sections that identify
// a recognizable technique or data structure.
const sectionTags: Record<string, string> = {
    'two-pointers': 'two-pointers', 'sliding-window': 'sliding-window',
    stack: 'stack', 'binary-search': 'binary-search', heap: 'heap',
    backtracking: 'backtracking', tries: 'trie', trie: 'trie',
    'dp-1d': 'dynamic-programming', 'dp-2d': 'dynamic-programming',
    'dynamic-programming': 'dynamic-programming', greedy: 'greedy',
    intervals: 'intervals', 'bit-manipulation': 'bit-manipulation',
    'union-find': 'union-find', 'segment-tree': 'segment-tree',
    'prefix-sum': 'prefix-sum', sorting: 'sorting',
    'breadth-first-search': 'breadth-first-search', 'depth-first-search': 'depth-first-search',
    'topological-sort': 'topological-sort', 'shortest-path': 'shortest-path'
};
type CourseSections = { info: { 'problems-of-category': Record<string, string[]> } };

export function buildCoursePatternIndex(courses: CourseSections[]): Map<string, string[]> {
    const index = new Map<string, Set<string>>();
    for (const course of courses) {
        for (const [section, ids] of Object.entries(course.info['problems-of-category'])) {
            const tag = sectionTags[patternId(section)];
            if (!tag) continue;
            for (const id of ids) {
                if (!index.has(id)) index.set(id, new Set());
                index.get(id)!.add(tag);
            }
        }
    }
    return new Map([...index].map(([id, tags]) => [id, [...tags]]));
}

export function resolveCoursePatterns(id: string, category: string | undefined, explicit: string[] | undefined,
    index: Map<string, string[]>): string[] {
    return [...new Set([...resolvePatterns(id, category, explicit), ...(index.get(id) ?? [])])];
}
