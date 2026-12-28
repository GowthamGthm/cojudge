## Approach

Split the numbers into a positive subset with sum `P` and a negative subset with sum
`N`. Since `P + N` is the array sum and `P - N` is the target, `P` must equal
`(sum(nums) + target) / 2`. Count subsets with that sum using backward one-dimensional
dynamic programming. Zero values naturally double every existing count.

## Complexity Analysis

- **Time Complexity:** O(n * S), where `S` is `sum(nums)`.
- **Space Complexity:** O(S).

## Implementation

```python
from typing import List


class Solution:
    def findTargetSumWays(self, nums: List[int], target: int) -> int:
        total = sum(nums)
        if target < -total or target > total or (total + target) % 2:
            return 0

        subset = (total + target) // 2
        ways = [0] * (subset + 1)
        ways[0] = 1
        for num in nums:
            for value in range(subset, num - 1, -1):
                ways[value] += ways[value - num]
        return ways[subset]
```

## Java Solution

```java
class Solution {
    public int findTargetSumWays(int[] nums, int target) {
        int sum = 0;
        for (int num : nums) sum += num;
        if (target < -sum || target > sum) return 0;

        int offset = sum;
        int[] ways = new int[2 * sum + 1];
        ways[offset] = 1;
        int reachable = 0;
        for (int num : nums) {
            int[] next = new int[ways.length];
            for (int value = -reachable; value <= reachable; value++) {
                int count = ways[value + offset];
                if (count == 0) continue;
                next[value + num + offset] += count;
                next[value - num + offset] += count;
            }
            ways = next;
            reachable += num;
        }
        return ways[target + offset];
    }

}
```
