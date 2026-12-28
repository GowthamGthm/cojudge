## Approach

Sort the candidates so a branch can stop as soon as the next value exceeds the remaining target. Backtrack with a nondecreasing start index, and recurse from the same index after a choice so that each candidate may be reused without generating permutations of one combination.

## Complexity Analysis

- **Time Complexity:** O(n log n + S + R * L), where `S` is the number of backtracking states, `R` is the number of returned combinations, and `L` is their maximum length.
- **Space Complexity:** O(n + L + R * L) for the sorted candidates, recursion path, and output.

## Implementation

```python
from typing import List


class Solution:
    def combinationSum(self, candidates: List[int], target: int) -> List[List[int]]:
        candidates = sorted(candidates)
        result: List[List[int]] = []
        current: List[int] = []

        def search(start: int, remaining: int) -> None:
            if remaining == 0:
                result.append(current[:])
                return
            for i in range(start, len(candidates)):
                value = candidates[i]
                if value > remaining:
                    break
                current.append(value)
                search(i, remaining - value)
                current.pop()

        search(0, target)
        return result
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int[][] combinationSum(int[] candidates, int target) {
        int[] values = candidates.clone();
        Arrays.sort(values);
        List<int[]> result = new ArrayList<>();
        search(values, target, 0, new ArrayList<>(), result);
        return result.toArray(new int[result.size()][]);
    }

    private void search(int[] candidates, int remaining, int start, List<Integer> current,
                        List<int[]> result) {
        if (remaining == 0) {
            result.add(toArray(current));
            return;
        }

        for (int i = start; i < candidates.length && candidates[i] <= remaining; i++) {
            current.add(candidates[i]);
            search(candidates, remaining - candidates[i], i, current, result);
            current.remove(current.size() - 1);
        }
    }

    private int[] toArray(List<Integer> values) {
        int[] result = new int[values.size()];
        for (int i = 0; i < values.size(); i++) result[i] = values.get(i);
        return result;
    }

}
```
