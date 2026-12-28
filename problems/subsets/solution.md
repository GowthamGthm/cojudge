## Approach

Use backtracking to make an exclude-or-include choice for each input value. Once every position has been considered, copy the current path into the result; uniqueness of the input values guarantees unique subsets.

## Complexity Analysis

- **Time Complexity:** O(n * 2^n), accounting for copying all `2^n` subsets.
- **Space Complexity:** O(n * 2^n) for the result and O(n) auxiliary recursion space.

## Implementation

```python
from typing import List


class Solution:
    def subsets(self, nums: List[int]) -> List[List[int]]:
        result: List[List[int]] = []
        current: List[int] = []

        def search(index: int) -> None:
            if index == len(nums):
                result.append(current[:])
                return
            search(index + 1)
            current.append(nums[index])
            search(index + 1)
            current.pop()

        search(0)
        return result
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int[][] subsets(int[] nums) {
        int[] values = nums.clone();
        Arrays.sort(values);
        List<int[]> result = new ArrayList<>();
        buildSubsets(values, 0, new ArrayList<>(), result);
        return result.toArray(new int[result.size()][]);
    }

    private void buildSubsets(int[] nums, int index, List<Integer> current, List<int[]> result) {
        if (index == nums.length) {
            result.add(toArray(current));
            return;
        }

        buildSubsets(nums, index + 1, current, result);
        current.add(nums[index]);
        buildSubsets(nums, index + 1, current, result);
        current.remove(current.size() - 1);
    }

    private int[] toArray(List<Integer> values) {
        int[] result = new int[values.size()];
        for (int i = 0; i < values.size(); i++) result[i] = values.get(i);
        return result;
    }

}
```
