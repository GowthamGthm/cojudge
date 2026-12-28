import { describe, expect, it } from 'vitest';
import { buildPatternGroups, matchesPattern, patternId, patternLabel, resolvePatterns } from './algorithmPatterns';

describe('algorithm patterns', () => {
    it.each([
        ['Array', 'Arrays'], ['String', 'Strings'], ['Tree', 'Trees'], ['Graph', 'Graphs'],
        ['Linked List', 'Linked Lists'], ['Interval', 'Intervals'], ['Heap', 'Heaps'],
        ['Two Pointer', 'Two Pointers'], ['DP', 'Dynamic Programming'],
        ['BFS', 'Breadth-First Search'], ['DFS', 'Depth First Search']
    ])('normalizes %s and %s to the same ID', (a, b) => {
        expect(patternId(a)).toBe(patternId(b));
        expect(resolvePatterns('pack/problem', undefined, [a, b])).toEqual([patternId(a)]);
    });
    it('merges aliases and duplicate problem IDs in groups and dashboard filters', () => {
        const problem = { id: 'p', title: 'Problem', difficulty: 'Easy', patterns: ['Array', 'Arrays', 'Two Pointers'] };
        const groups = buildPatternGroups([problem, problem], { p: true });
        expect(groups.find((g) => g.id === 'arrays')).toMatchObject({ label: 'Arrays', solved: 1 });
        expect(groups.find((g) => g.id === 'arrays')?.problems).toHaveLength(1);
        expect(matchesPattern(problem, 'arrays')).toBe(true);
        expect(matchesPattern({ ...problem, patterns: ['Array'] }, 'Arrays')).toBe(true);
        expect(matchesPattern(problem, 'Sliding Window')).toBe(false);
        expect(matchesPattern({ ...problem, patterns: [' '] }, 'unclassified')).toBe(true);
    });
    it('tags bundled problems with multiple techniques', () => {
        expect(resolvePatterns('two-sum', 'array')).toEqual(expect.arrayContaining(['hash-map', 'arrays']));
        expect(resolvePatterns('longest-substring-without-repeating-characters', 'string'))
            .toContain('sliding-window');
    });
    it('uses explicit tags for packs and avoids matching their slug to bundled problems', () => {
        expect(resolvePatterns('pack/two-sum', 'array')).toEqual(['arrays']);
        expect(resolvePatterns('pack/p', 'array', ['Sliding Window', 'sliding-window'])).toEqual(['sliding-window']);
        expect(patternLabel(patternId('Dynamic Programming'))).toBe('Dynamic Programming');
    });
    it('counts each problem once per pattern and orders the learning path by difficulty', () => {
        const groups = buildPatternGroups([
            { id: 'h', title: 'Hard', difficulty: 'Hard', patterns: ['Heap', 'heap'] },
            { id: 'e', title: 'Easy', difficulty: 'Easy', patterns: ['heap'] },
            { id: 'u', title: 'Unknown', difficulty: 'Medium' }
        ], { h: true });
        const heap = groups.find((g) => g.id === 'heap')!;
        expect(heap.solved).toBe(1);
        expect(heap.problems.map((p) => p.id)).toEqual(['e', 'h']);
        expect(groups.find((g) => g.id === 'unclassified')?.problems).toHaveLength(1);
    });
});
