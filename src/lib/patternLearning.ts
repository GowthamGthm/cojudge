import { patternId, patternLabel, resolvePatterns } from './algorithmPatterns';

// Broad input topics alone do not identify an algorithm to use.
const topics = new Set(['arrays', 'strings', 'trees', 'graphs', 'linked-lists', 'matrix', 'math']);
const cues: Record<string, string> = {
    'hash-map': 'Look for fast lookups, frequency counts, or previously seen values.',
    'two-pointers': 'Look for two positions moving through a sequence to narrow the search.',
    'sliding-window': 'Look for a contiguous range whose boundaries can move as you scan.',
    'binary-search': 'Look for a sorted search space or a condition that changes monotonically.',
    'dynamic-programming': 'Look for repeated subproblems whose results can be reused.',
    greedy: 'Look for a local choice that can be proved safe for the remaining problem.',
    backtracking: 'Look for choices to explore and undo while building candidates.',
    'breadth-first-search': 'Explore neighbors level by level, often with a queue.',
    'depth-first-search': 'Explore one path deeply before returning to explore alternatives.',
    'topological-sort': 'Look for dependencies that must be processed before their dependents.',
    'union-find': 'Look for merging groups and checking whether two items share a group.',
    'shortest-path': 'Look for a minimum distance or cost between connected states.',
    heap: 'Look for repeated access to the smallest or largest candidate.',
    stack: 'Look for nested structure or the most recently seen unresolved item.',
    'monotonic-stack': 'Keep candidates in order to find the next greater or smaller value.',
    'monotonic-queue': 'Maintain ordered candidates as a window moves.',
    'prefix-sum': 'Precompute cumulative totals to answer range-sum queries quickly.',
    'prefix-products': 'Combine products from the left and right of each position.',
    'fast-and-slow-pointers': 'Move pointers at different speeds to detect a cycle or find a midpoint.',
    intervals: 'Sort boundaries and reason about overlapping ranges.',
    trie: 'Share prefixes in a tree to support prefix-based lookups.',
    'segment-tree': 'Look for repeated range queries and updates over a sequence.',
    'bit-manipulation': 'Consider bit masks, shifts, and XOR when working with individual bits.',
    sorting: 'Sorting can put related values next to each other or simplify comparisons.',
    'binary-exponentiation': 'Repeatedly square the base and halve the exponent.',
    'kadanes-algorithm': 'Track the best subarray ending at the current position.'
};

export function learningPatterns(id: string, explicit?: string[]): { id: string; label: string; cue?: string }[] {
    return resolvePatterns(id, undefined, explicit)
        .map(patternId)
        .filter((tag) => !topics.has(tag))
        .map((tag) => ({ id: tag, label: patternLabel(tag), cue: cues[tag] }));
}
