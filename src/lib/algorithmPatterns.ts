// Curated tags for bundled problems. A problem can use several techniques.
const curated: Record<string, string[]> = {
    'Two Pointers': ['3sum','container-with-most-water','two-sum-ii-input-array-is-sorted','valid-palindrome','trapping-rain-water','merge-sorted-lists','remove-nth-node-from-end-of-list','reorder-list','palindromic-substrings','partition-labels'],
    'Sliding Window': ['longest-substring-without-repeating-characters','longest-repeating-character-replacement','minimum-window-substring','permutation-in-string','sliding-window-maximum','find-all-anagrams-in-a-string','minimum-size-subarray-sum'],
    'Hash Map': ['two-sum','contains-duplicate','group-anagrams','valid-anagram','longest-consecutive-sequence','happy-number','copy-list-with-random-pointer','lru-cache','time-based-key-value-store','top-k-frequent-elements','target-sum','detect-squares','encode-and-decode-strings'],
    'Binary Search': ['binary-search','find-minimum-in-rotated-sorted-array','search-in-rotated-sorted-array','koko-eating-bananas','median-of-two-sorted-arrays','search-a-2d-matrix','time-based-key-value-store','find-the-duplicate-number'],
    'Dynamic Programming': ['climbing-stairs','min-cost-climbing-stairs','coin-change','coin-change-ii','combination-sum-iv','decode-ways','house-robber','house-robber-ii','jump-game-ii','longest-common-subsequence','longest-increasing-subsequence','unique-paths','word-break','best-time-to-buy-and-sell-stock-with-cooldown','burst-balloons','distinct-subsequences','edit-distance','interleaving-string','longest-increasing-path-in-a-matrix','longest-palindromic-substring','palindromic-substrings','partition-equal-subset-sum','regular-expression-matching','target-sum','maximum-product-subarray','maximum-subarray','best-time-to-buy-and-sell-stock'],
    'Greedy': ['best-time-to-buy-and-sell-stock','jump-game','jump-game-ii','gas-station','merge-intervals','insert-interval','non-overlapping-intervals','partition-labels','task-scheduler','hand-of-straights','merge-triplets-to-form-target-triplet','car-fleet','last-stone-weight','meeting-rooms-ii'],
    'Backtracking': ['combination-sum','combination-sum-ii','generate-parentheses','letter-combinations-of-a-phone-number','n-queens','palindrome-partitioning','permutations','subsets','subsets-ii','word-search','word-search-ii','design-add-and-search-words-data-structure','valid-sudoku'],
    'Breadth-First Search': ['binary-tree-level-order-traversal','binary-tree-right-side-view','clone-graph','course-schedule','course-schedule-ii','number-of-islands','rotting-oranges','walls-and-gates','word-ladder','serialize-and-deserialize-binary-tree','surrounded-regions'],
    'Depth-First Search': ['balanced-binary-tree','binary-tree-maximum-path-sum','binary-tree-right-side-view','clone-graph','construct-binary-tree-from-preorder-and-inorder-traversal','count-good-nodes-in-binary-tree','diameter-of-binary-tree','invert-binary-tree','kth-smallest-element-in-a-bst','lowest-common-ancestor-of-a-binary-search-tree','maximum-depth-of-binary-tree','same-tree','serialize-and-deserialize-binary-tree','subtree-of-another-tree','validate-binary-search-tree','graph-valid-tree','number-of-connected-components-in-an-undirected-graph','number-of-islands','max-area-of-island','pacific-atlantic-water-flow','surrounded-regions','word-search','word-search-ii','alien-dictionary','course-schedule','course-schedule-ii','longest-increasing-path-in-a-matrix','reconstruct-itinerary'],
    'Topological Sort': ['course-schedule','course-schedule-ii','alien-dictionary'],
    'Union Find': ['redundant-connection','graph-valid-tree','number-of-connected-components-in-an-undirected-graph','min-cost-to-connect-all-points','swim-in-rising-water'],
    'Shortest Path': ['network-delay-time','cheapest-flights-within-k-stops','word-ladder','swim-in-rising-water','rotting-oranges'],
    'Heap': ['find-median-from-data-stream','kth-largest-element-in-a-stream','kth-largest-element-in-an-array','k-closest-points-to-origin','top-k-frequent-elements','last-stone-weight','merge-k-sorted-lists','meeting-rooms-ii','minimum-interval-to-include-each-query','network-delay-time','task-scheduler'],
    'Stack': ['valid-parentheses','valid-parenthesis-string','min-stack','evaluate-reverse-polish-notation','daily-temperatures','largest-rectangle-in-histogram','trapping-rain-water','car-fleet','serialize-and-deserialize-binary-tree'],
    'Monotonic Stack': ['daily-temperatures','largest-rectangle-in-histogram','trapping-rain-water','car-fleet'],
    'Monotonic Queue': ['sliding-window-maximum'],
    'Prefix Sum': ['static-range-sum','maximum-subarray'],
    'Prefix Products': ['product-of-array-except-self'],
    'Binary Exponentiation': ['powx-n'],
    'Kadane’s Algorithm': ['maximum-subarray','maximum-product-subarray'],
    'Intervals': ['insert-interval','merge-intervals','meeting-rooms','meeting-rooms-ii','non-overlapping-intervals','minimum-interval-to-include-each-query'],
    'Linked Lists': ['add-two-numbers','copy-list-with-random-pointer','linked-list-cycle','merge-k-sorted-lists','merge-two-sorted-lists','remove-nth-node-from-end-of-list','reorder-list','reverse-linked-list','reverse-nodes-in-k-group','lru-cache'],
    'Fast and Slow Pointers': ['linked-list-cycle','find-the-duplicate-number','happy-number'],
    'Trees': ['balanced-binary-tree','binary-tree-level-order-traversal','binary-tree-maximum-path-sum','binary-tree-right-side-view','construct-binary-tree-from-preorder-and-inorder-traversal','count-good-nodes-in-binary-tree','diameter-of-binary-tree','invert-binary-tree','kth-smallest-element-in-a-bst','lowest-common-ancestor-of-a-binary-search-tree','maximum-depth-of-binary-tree','same-tree','serialize-and-deserialize-binary-tree','subtree-of-another-tree','validate-binary-search-tree'],
    'Trie': ['implement-trie-prefix-tree','design-add-and-search-words-data-structure','word-search-ii'],
    'Bit Manipulation': ['counting-bits','missing-number','number-of-1-bits','reverse-bits','single-number','sum-of-two-integers'],
    'Sorting': ['3sum','group-anagrams','merge-intervals','insert-interval','meeting-rooms','meeting-rooms-ii','non-overlapping-intervals','car-fleet','hand-of-straights','top-k-frequent-elements'],
    'Math': ['reverse-integer','multiply-strings','powx-n','plus-one','sum-of-two-integers','happy-number','counting-bits'],
    'Matrix': ['rotate-image','set-matrix-zeroes','spiral-matrix','search-a-2d-matrix','number-of-islands','max-area-of-island','word-search','word-search-ii','valid-sudoku']
};

const categoryAliases: Record<string, string> = {
    array: 'Arrays', arrays: 'Arrays', string: 'Strings', strings: 'Strings',
    dp: 'Dynamic Programming', 'dynamic-programming': 'Dynamic Programming',
    graph: 'Graphs', graphs: 'Graphs', tree: 'Trees', trees: 'Trees',
    'linked-list': 'Linked Lists', 'linked-lists': 'Linked Lists',
    heap: 'Heap', interval: 'Intervals', intervals: 'Intervals', matrix: 'Matrix',
    stack: 'Stack', trie: 'Trie', binary: 'Bit Manipulation',
    backtracking: 'Backtracking', greedy: 'Greedy', 'binary-search': 'Binary Search',
    'sliding-window': 'Sliding Window', 'two-pointer': 'Two Pointers', 'two-pointers': 'Two Pointers',
    'dp-2d': 'Dynamic Programming', 'prefix-sums': 'Prefix Sum', 'prefix-sum': 'Prefix Sum', math: 'Math'
};
// Only merge known synonyms. Technique names such as "Dynamic Programming"
// and "Greedy" must remain distinct even when their problems overlap.
const patternAliases: Record<string, string> = {
    array: 'arrays', string: 'strings', graph: 'graphs', tree: 'trees',
    'linked-list': 'linked-lists', 'interval': 'intervals',
    'two-pointer': 'two-pointers', 'fast-and-slow-pointer': 'fast-and-slow-pointers',
    'fast-slow-pointers': 'fast-and-slow-pointers',
    'prefix-sums': 'prefix-sum', 'prefix-product': 'prefix-products',
    'hashmap': 'hash-map', 'hash-maps': 'hash-map', 'hash-table': 'hash-map',
    'hash-set': 'hash-set', 'hash-sets': 'hash-set',
    heaps: 'heap', 'priority-queue': 'priority-queues',
    stacks: 'stack', tries: 'trie', 'binary-searches': 'binary-search',
    'sliding-windows': 'sliding-window', 'union-find-sets': 'union-find',
    dsu: 'union-find', 'disjoint-set-union': 'union-find',
    dp: 'dynamic-programming', 'dp-2d': 'dynamic-programming',
    bfs: 'breadth-first-search', dfs: 'depth-first-search',
    'topological-sorting': 'topological-sort', 'shortest-paths': 'shortest-path',
    'bit-manipulations': 'bit-manipulation', 'matrices': 'matrix'
};
export function patternId(value: string): string {
    const id = value.trim().toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    return Object.prototype.hasOwnProperty.call(patternAliases, id) ? patternAliases[id] : id;
}

export function matchesPattern(problem: PatternProblem, pattern: string): boolean {
    const tags = (problem.patterns ?? []).map(patternId).filter(Boolean);
    return tags.length ? tags.includes(patternId(pattern)) : patternId(pattern) === 'unclassified';
}
const labels = new Map(Object.keys(curated).concat(Object.values(categoryAliases)).map((label) => [patternId(label), label]));
export function patternLabel(id: string): string {
    return labels.get(id) ?? id.split('-').map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
export function resolvePatterns(id: string, category?: string, explicit?: string[]): string[] {
    if (explicit?.length) return [...new Set(explicit.map(patternId).filter(Boolean))];
    const tags: string[] = [];
    if (!id.includes('/')) {
        for (const [label, slugs] of Object.entries(curated)) if (slugs.includes(id)) tags.push(patternId(label));
    }
    const fallback = category && categoryAliases[patternId(category)];
    if (fallback) tags.push(patternId(fallback));
    return [...new Set(tags)];
}

export type PatternProblem = { id: string; title: string; difficulty: string; patterns?: string[] };
export type PatternGroup = { id: string; label: string; problems: PatternProblem[]; solved: number };
export function buildPatternGroups(problems: PatternProblem[], solved: Record<string, boolean>): PatternGroup[] {
    const groups = new Map<string, PatternGroup>();
    const seen = new Map<string, Set<string>>();
    for (const problem of problems) {
        const tags = [...new Set((problem.patterns ?? []).map(patternId).filter(Boolean))];
        if (!tags.length) tags.push('unclassified');
        for (const id of tags) {
            let group = groups.get(id);
            if (!group) {
                group = { id, label: patternLabel(id), problems: [], solved: 0 };
                groups.set(id, group);
                seen.set(id, new Set());
            }
            if (seen.get(id)!.has(problem.id)) continue;
            seen.get(id)!.add(problem.id);
            group.problems.push(problem);
            if (solved[problem.id]) group.solved++;
        }
    }
    const rank: Record<string, number> = { easy: 0, medium: 1, hard: 2 };
    for (const group of groups.values()) {
        group.problems.sort((a, b) => (rank[a.difficulty.toLowerCase()] ?? 3) - (rank[b.difficulty.toLowerCase()] ?? 3)
            || a.title.localeCompare(b.title));
    }
    return [...groups.values()].sort((a, b) => a.label.localeCompare(b.label));
}
