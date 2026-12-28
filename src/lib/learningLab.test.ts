import { describe, expect, it } from 'vitest';
import { dryRun } from './learningLab';

describe('learning lab', () => {
    it('sorts with each supported sorting algorithm and preserves earlier snapshots', () => {
        for (const algorithm of ['bubble', 'insertion', 'merge', 'quick'] as const) {
            const trace = dryRun(algorithm, [3, 1, 2, 1], 0, 1);
            expect(trace[0].visual).toMatchObject({ values: [3, 1, 2, 1] });
            expect(trace.at(-1)?.visual).toMatchObject({ values: [1, 1, 2, 3] });
        }
    });
    it('reverses links and visits trees in the selected order', () => {
        expect(dryRun('reverse-list', [4, 5, 6], 0, 1).at(-1)?.visual)
            .toMatchObject({ edges: [[1, 0], [2, 1]] });
        expect(dryRun('inorder', [2, 1, 3], 0, 1).at(-1)?.variables.order).toBe('1, 2, 3');
        expect(dryRun('preorder', [2, 1, 3], 0, 1).at(-1)?.variables.order).toBe('2, 1, 3');
        expect(dryRun('level-order', [2, 1, 3], 0, 1).at(-1)?.variables.order).toBe('2, 1, 3');
    });
    it('traces directed graphs and detects topological cycles', () => {
        const edges: [number, number][] = [[1, 2], [1, 3], [2, 4], [3, 4]];
        expect(dryRun('bfs', [1, 2, 3, 4], 0, 1, edges).at(-1)?.variables.order).toBe('1, 2, 3, 4');
        expect(dryRun('dfs', [1, 2, 3, 4], 0, 1, edges).at(-1)?.variables.order).toBe('1, 2, 4, 3');
        expect(dryRun('topological', [1, 2], 0, 1, [[1, 2], [2, 1]]).at(-1)?.message).toContain('cycle');
        expect(() => dryRun('bfs', [1, 2], 0, 1, [[1, 3]])).toThrow('edge');
    });
    it('shows DP values and backtracking results with limits', () => {
        expect(dryRun('fibonacci', [6], 0, 1).at(-1)?.variables.result).toBe(8);
        expect(dryRun('subsets', [1, 2], 0, 1).at(-1)?.variables.count).toBe(4);
        expect(() => dryRun('subsets', Array(9).fill(1), 0, 1)).toThrow('8');
        expect(() => dryRun('fibonacci', [21], 0, 1)).toThrow('20');
    });
    it('records independent hash map snapshots and the matching indices', () => {
        const trace = dryRun('two-sum', [2, 7, 11], 9, 2);
        expect(trace[0].memory).toEqual([]);
        expect(trace.at(-1)?.variables).toEqual({ first: 0, second: 1 });
        expect(trace.at(-1)?.memory).toEqual([[2, 0]]);
    });
    it('validates inputs and traces searches and windows', () => {
        expect(() => dryRun('binary', [3, 1], 1, 1)).toThrow('sorted');
        expect(() => dryRun('window', [1, 2], 0, 3)).toThrow('Window size');
        expect(dryRun('binary', [1, 3, 5], 5, 1).at(-1)?.variables.result).toBe(2);
        expect(dryRun('window', [2, 1, 4], 0, 2).at(-1)?.variables.result).toBe(5);
    });
    it('shows the different removal orders of stacks and queues', () => {
        const stack = dryRun('stack', [1, 2, 3], 0, 1);
        const queue = dryRun('queue', [1, 2, 3], 0, 1);
        expect(stack[4].variables.removed).toBe(3);
        expect(queue[4].variables.removed).toBe(1);
        expect(stack[3].structure).toEqual([1, 2, 3]);
        expect(queue.at(-1)?.structure).toEqual([]);
    });
});
