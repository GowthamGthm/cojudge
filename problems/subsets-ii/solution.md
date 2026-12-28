## Approach

Sort the input so duplicate values are adjacent, then use backtracking to enumerate subsets. Every recursion state contributes the current subset. At a given recursion depth, skip a value when it is equal to the previous candidate so the same subset is not generated twice.

## Complexity Analysis

- **Time Complexity:** O(n log n + n * S), where `S` is the number of distinct subsets and copying each subset costs up to O(n).
- **Space Complexity:** O(n) auxiliary recursion and path space, excluding the O(n * S) output.

## Implementation

```python
from typing import List


class Solution:
    def subsetsWithDup(self, nums: List[int]) -> List[List[int]]:
        nums = sorted(nums)
        result: List[List[int]] = []
        current: List[int] = []

        def backtrack(start: int) -> None:
            result.append(current.copy())
            for i in range(start, len(nums)):
                if i > start and nums[i] == nums[i - 1]:
                    continue
                current.append(nums[i])
                backtrack(i + 1)
                current.pop()

        backtrack(0)
        return result
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int[][] subsetsWithDup(int[] nums) {
        int[] sorted = nums.clone();
        Arrays.sort(sorted);
        List<int[]> result = new ArrayList<>();
        buildSubsets(sorted, 0, new ArrayList<>(), result);
        return result.toArray(new int[result.size()][]);
    }

    private void buildSubsets(int[] nums, int start, List<Integer> current, List<int[]> result) {
        int[] subset = new int[current.size()];
        for (int i = 0; i < current.size(); i++) subset[i] = current.get(i);
        result.add(subset);

        for (int i = start; i < nums.length; i++) {
            if (i > start && nums[i] == nums[i - 1]) continue;
            current.add(nums[i]);
            buildSubsets(nums, i + 1, current, result);
            current.remove(current.size() - 1);
        }
    }

}
```
