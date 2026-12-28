import type { DryAlgorithm, DryStep } from './learningLab';

export type Visual =
    | { kind: 'array'; values: (number | null)[]; label: string }
    | { kind: 'nodes'; values: number[]; edges: [number, number][]; active: number[];
        layout: 'list' | 'tree' | 'graph'; visited: number[] }
    | { kind: 'choices'; values: number[]; results: number[][] };

export function extendedRun(algorithm: DryAlgorithm, nums: number[], _target: number,
    edges: [number, number][]): DryStep[] {
    const steps: DryStep[] = [];
    function emit(message: string, variables: DryStep['variables'], visual: Visual) {
        steps.push({ message, variables: { ...variables }, active: [], memory: [], visual });
    }
    if (['bubble', 'insertion', 'merge', 'quick'].includes(algorithm)) {
        const a = [...nums];
        const show = (message: string, active: number[] = []) => {
            emit(message, {}, { kind: 'array', values: [...a], label: 'Array' });
            steps[steps.length - 1].active = active;
        };
        const swap = (i: number, j: number) => { [a[i], a[j]] = [a[j], a[i]]; };
        show('Start with the unsorted array.');
        if (algorithm === 'bubble') {
            for (let end = a.length - 1; end > 0; end--) {
                let changed = false;
                for (let i = 0; i < end; i++) {
                    show('Compare neighboring values.', [i, i + 1]);
                    if (a[i] > a[i + 1]) { swap(i, i + 1); changed = true; show('Swap the neighbors.', [i, i + 1]); }
                }
                if (!changed) break;
            }
        } else if (algorithm === 'insertion') {
            for (let i = 1; i < a.length; i++) {
                let j = i;
                while (j > 0 && a[j - 1] > a[j]) {
                    swap(j - 1, j); show('Move the value left into the sorted part.', [j - 1, j]); j--;
                }
                show('The left part is now sorted.', Array.from({ length: i + 1 }, (_, x) => x));
            }
        } else if (algorithm === 'merge') {
            function merge(lo: number, hi: number) {
                if (lo >= hi) return;
                const mid = Math.floor((lo + hi) / 2);
                show('Split this range into two halves.', [lo, mid, hi]);
                merge(lo, mid); merge(mid + 1, hi);
                const left = a.slice(lo, mid + 1), right = a.slice(mid + 1, hi + 1);
                let i = 0, j = 0, out = lo;
                while (i < left.length || j < right.length) {
                    a[out] = j >= right.length || (i < left.length && left[i] <= right[j]) ? left[i++] : right[j++];
                    show('Copy the next smallest value from the two sorted halves.', [out++]);
                }
            }
            merge(0, a.length - 1);
        } else {
            function quick(lo: number, hi: number) {
                if (lo >= hi) return;
                const pivot = a[hi]; let i = lo;
                show('Choose the last value as the pivot.', [hi]);
                for (let j = lo; j < hi; j++) {
                    show('Compare the current value with the pivot.', [j, hi]);
                    if (a[j] <= pivot) { swap(i, j); show('Move the value to the left partition.', [i, j]); i++; }
                }
                swap(i, hi); show('Place the pivot between the partitions.', [i]);
                quick(lo, i - 1); quick(i + 1, hi);
            }
            quick(0, a.length - 1);
        }
        show('The array is sorted.');
    } else if (algorithm === 'reverse-list') {
        const links = nums.map((_, i) => i + 1 < nums.length ? i + 1 : -1);
        const show = (message: string, prev: number, cur: number) => emit(message, { previous: prev, current: cur },
            { kind: 'nodes', values: [...nums], edges: links.flatMap((v, i) => v < 0 ? [] : [[i, v] as [number, number]]),
                active: [prev, cur].filter(i => i >= 0), layout: 'list', visited: [] });
        let prev = -1, cur = 0;
        show('Start at the head. −1 means no node.', prev, cur);
        while (cur !== -1) {
            const next = links[cur]; links[cur] = prev;
            show('Reverse the current node’s link.', prev, cur);
            prev = cur; cur = next;
        }
        show('The previous node is the new head.', prev, cur);
    } else if (['inorder', 'preorder', 'level-order'].includes(algorithm)) {
        if (nums.length > 15) throw new Error('Use at most 15 values for the tree diagram.');
        const links: [number, number][] = nums.flatMap((_, i) =>
            [2 * i + 1, 2 * i + 2].filter(j => j < nums.length).map(j => [i, j] as [number, number]));
        const visited: number[] = [];
        const show = (message: string, i: number) => emit(message, { order: visited.map(v => nums[v]).join(', ') || 'Empty' },
            { kind: 'nodes', values: [...nums], edges: links, active: i < 0 ? [] : [i], layout: 'tree', visited: [...visited] });
        const visit = (i: number) => { visited.push(i); show('Visit this node.', i); };
        function walk(i: number) {
            if (i >= nums.length) return;
            if (algorithm === 'preorder') visit(i);
            walk(2 * i + 1);
            if (algorithm === 'inorder') visit(i);
            walk(2 * i + 2);
        }
        show('Start at the root of the level-order tree.', 0);
        if (algorithm === 'level-order') for (let i = 0; i < nums.length; i++) visit(i);
        else walk(0);
        show('Traversal complete.', -1);
    } else if (['bfs', 'dfs', 'topological'].includes(algorithm)) {
        if (nums.length > 15 || new Set(nums).size !== nums.length)
            throw new Error('Use up to 15 distinct graph node values.');
        if (!Array.isArray(edges) || edges.length > 40 || edges.some(e => !Array.isArray(e) || e.length !== 2 ||
            !nums.includes(e[0]) || !nums.includes(e[1]))) throw new Error('Each edge must contain two listed node values (up to 40 edges).');
        const links = edges.map(([a, b]) => [nums.indexOf(a), nums.indexOf(b)] as [number, number]);
        const visited: number[] = [];
        const show = (message: string, active: number[], extra: DryStep['variables'] = {}) =>
            emit(message, { order: visited.map(i => nums[i]).join(', ') || 'Empty', ...extra },
                { kind: 'nodes', values: [...nums], edges: links, active, layout: 'graph', visited: [...visited] });
        const adj = nums.map(() => [] as number[]);
        for (const [a, b] of links) adj[a].push(b);
        show('Start with a directed graph.', []);
        if (algorithm === 'topological') {
            const degree = nums.map(() => 0);
            for (const [, b] of links) degree[b]++;
            const queue = degree.flatMap((d, i) => d === 0 ? [i] : []);
            while (queue.length) {
                const i = queue.shift()!; visited.push(i);
                for (const j of adj[i]) if (--degree[j] === 0) queue.push(j);
                show('Remove a node with no incoming edges and update its neighbors.', [i], { ready: queue.map(j => nums[j]).join(', ') || 'Empty' });
            }
            show(visited.length === nums.length ? 'Topological order complete.' : 'A cycle prevents a complete topological order.', []);
        } else {
            const seen = new Set<number>();
            for (let start = 0; start < nums.length; start++) {
                if (seen.has(start)) continue;
                if (algorithm === 'bfs') {
                    const queue = [start]; seen.add(start);
                    while (queue.length) {
                        const i = queue.shift()!; visited.push(i);
                        for (const j of adj[i]) if (!seen.has(j)) { seen.add(j); queue.push(j); }
                        show('Visit a node and enqueue unseen neighbors.', [i], { queue: queue.map(j => nums[j]).join(', ') || 'Empty' });
                    }
                } else {
                    function dfs(i: number) {
                        if (seen.has(i)) return;
                        seen.add(i); visited.push(i); show('Visit this node and explore its neighbors.', [i]);
                        for (const j of adj[i]) dfs(j);
                        show('Return from this node.', [i]);
                    }
                    dfs(start);
                }
            }
            show('Traversal complete, including disconnected nodes.', []);
        }
    } else if (algorithm === 'fibonacci') {
        if (nums.length !== 1 || nums[0] < 0 || nums[0] > 20) throw new Error('Enter one integer from 0 to 20, such as [6].');
        const n = nums[0], dp: (number | null)[] = Array(n + 1).fill(null);
        const show = (message: string, i: number) => emit(message, { index: i }, { kind: 'array', values: [...dp], label: 'Fibonacci table' });
        for (let i = 0; i <= n; i++) {
            dp[i] = i < 2 ? i : dp[i - 1]! + dp[i - 2]!;
            show(i < 2 ? 'Set a base case.' : 'Add the previous two table entries.', i);
        }
        emit('The requested Fibonacci number is ready.', { result: dp[n]! }, { kind: 'array', values: dp, label: 'Fibonacci table' });
    } else if (algorithm === 'subsets') {
        if (nums.length > 8) throw new Error('Use at most 8 values for subset backtracking.');
        const chosen: number[] = [], results: number[][] = [];
        const show = (message: string) => emit(message, { count: results.length },
            { kind: 'choices', values: [...chosen], results: results.map(r => [...r]) });
        function visit(i: number) {
            if (i === nums.length) { results.push([...chosen]); show('Save this subset.'); return; }
            show('Explore the branch that skips the next value.');
            visit(i + 1);
            chosen.push(nums[i]); show('Include the next value.');
            visit(i + 1);
            chosen.pop(); show('Remove the value to backtrack.');
        }
        visit(0);
    } else throw new Error('Unsupported algorithm.');
    return steps;
}
