import { extendedRun, type Visual } from './dryRunExtended';
export type DryAlgorithm = 'linear' | 'binary' | 'two-sum' | 'two-pointers' | 'window' | 'stack' | 'queue'
    | 'bubble' | 'insertion' | 'merge' | 'quick' | 'reverse-list' | 'inorder' | 'preorder'
    | 'level-order' | 'bfs' | 'dfs' | 'topological' | 'fibonacci' | 'subsets';
export const dryAlgorithms: { id: DryAlgorithm; label: string }[] = [
    { id: 'linear', label: 'Linear search' }, { id: 'binary', label: 'Binary search' },
    { id: 'two-sum', label: 'Two Sum · hash map' }, { id: 'two-pointers', label: 'Two pointers · sorted' },
    { id: 'window', label: 'Fixed-size sliding window' },
    { id: 'stack', label: 'Stack · push and pop' }, { id: 'queue', label: 'Queue · enqueue and dequeue' },
    { id: 'bubble', label: 'Bubble sort' }, { id: 'insertion', label: 'Insertion sort' },
    { id: 'merge', label: 'Merge sort' }, { id: 'quick', label: 'Quick sort' },
    { id: 'reverse-list', label: 'Linked list · reverse' },
    { id: 'inorder', label: 'Binary tree · inorder' }, { id: 'preorder', label: 'Binary tree · preorder' },
    { id: 'level-order', label: 'Binary tree · level order' },
    { id: 'bfs', label: 'Graph · breadth-first search' }, { id: 'dfs', label: 'Graph · depth-first search' },
    { id: 'topological', label: 'Graph · topological sort' },
    { id: 'fibonacci', label: 'Dynamic programming · Fibonacci' }, { id: 'subsets', label: 'Backtracking · subsets' }
];
export const extendedAlgorithms: DryAlgorithm[] = ['bubble', 'insertion', 'merge', 'quick', 'reverse-list',
    'inorder', 'preorder', 'level-order', 'bfs', 'dfs', 'topological', 'fibonacci', 'subsets'];
export const graphAlgorithms: DryAlgorithm[] = ['bfs', 'dfs', 'topological'];
export type DryStep = {
    message: string; variables: Record<string, number | string>; active: number[]; memory: [number, number][];
    structure?: number[];
    visual?: Visual;
};

export function dryRun(algorithm: DryAlgorithm, nums: number[], target: number, k: number, edges: [number, number][] = []): DryStep[] {
    if (!nums.length || nums.length > 30 || nums.some(n => !Number.isSafeInteger(n) || Math.abs(n) > 1e9))
        throw new Error('Enter 1–30 integer values between −1 billion and 1 billion.');
    if (extendedAlgorithms.includes(algorithm)) return extendedRun(algorithm, nums, target, edges);
    if (!['window', 'stack', 'queue'].includes(algorithm) &&
        (!Number.isSafeInteger(target) || Math.abs(target) > 1e9)) throw new Error('Enter a valid integer target.');
    if ((algorithm === 'binary' || algorithm === 'two-pointers') && nums.some((n, i) => i > 0 && n < nums[i - 1]))
        throw new Error('This algorithm requires an ascending sorted array.');
    if (algorithm === 'window' && (!Number.isInteger(k) || k < 1 || k > nums.length))
        throw new Error('Window size must be between 1 and the array length.');
    const steps: DryStep[] = [];
    const memory = new Map<number, number>();
    const structure: number[] = [];
    function step(message: string, variables: DryStep['variables'], active: number[] = []) {
        steps.push({ message, variables: { ...variables }, active: [...active], memory: [...memory],
            ...(['stack', 'queue'].includes(algorithm) ? { structure: [...structure] } : {}) });
    }
    step('Start with the input array.', {});
    if (algorithm === 'linear') {
        for (let i = 0; i < nums.length; i++) {
            step('Compare the current value with the target.', { i, value: nums[i], target }, [i]);
            if (nums[i] === target) { step('Found the target.', { result: i }, [i]); return steps; }
        }
        step('Target not found.', { result: -1 });
    } else if (algorithm === 'binary') {
        let left = 0, right = nums.length - 1;
        while (left <= right) {
            const mid = left + Math.floor((right - left) / 2);
            step('Compare the middle value with the target.', { left, right, mid, value: nums[mid], target }, [mid]);
            if (nums[mid] === target) { step('Found the target.', { result: mid }, [mid]); return steps; }
            if (nums[mid] < target) { left = mid + 1; step('Discard the left half.', { left, right }); }
            else { right = mid - 1; step('Discard the right half.', { left, right }); }
        }
        step('The search interval is empty.', { result: -1 });
    } else if (algorithm === 'two-sum') {
        for (let i = 0; i < nums.length; i++) {
            const complement = target - nums[i];
            step('Look for the complement in the hash map.', { i, value: nums[i], complement }, [i]);
            if (memory.has(complement)) {
                const j = memory.get(complement)!;
                step('The complement was seen earlier.', { first: j, second: i }, [j, i]); return steps;
            }
            memory.set(nums[i], i);
            step('Store the value and its index.', { i }, [i]);
        }
        step('No matching pair was found.', {});
    } else if (algorithm === 'two-pointers') {
        let left = 0, right = nums.length - 1;
        while (left < right) {
            const sum = nums[left] + nums[right];
            step('Compare the sum at both pointers.', { left, right, sum, target }, [left, right]);
            if (sum === target) { step('Found a matching pair.', { left, right }, [left, right]); return steps; }
            if (sum < target) { left++; step('Move the left pointer right.', { left, right }, [left, right]); }
            else { right--; step('Move the right pointer left.', { left, right }, [left, right]); }
        }
        step('No matching pair was found.', { left, right });
    } else if (algorithm === 'stack' || algorithm === 'queue') {
        for (let i = 0; i < nums.length; i++) {
            structure.push(nums[i]);
            step(algorithm === 'stack' ? 'Push the value onto the stack.' : 'Enqueue the value at the back.',
                { i, size: structure.length }, [i]);
        }
        while (structure.length) {
            const removed = algorithm === 'stack' ? structure.pop()! : structure.shift()!;
            step(algorithm === 'stack' ? 'Pop the most recently pushed value.' : 'Dequeue the oldest value.',
                { removed, size: structure.length });
        }
    } else {
        let left = 0, sum = 0, best = -Infinity;
        for (let right = 0; right < nums.length; right++) {
            sum += nums[right];
            if (right - left + 1 > k) { sum -= nums[left]; left++; }
            if (right - left + 1 === k) best = Math.max(best, sum);
            step('Update the window sum and the best complete window.', {
                left, right, sum, best: Number.isFinite(best) ? best : 'No full window yet'
            }, Array.from({ length: right - left + 1 }, (_, i) => left + i));
        }
        step('The maximum fixed-size window sum is ready.', { result: best });
    }
    return steps;
}
