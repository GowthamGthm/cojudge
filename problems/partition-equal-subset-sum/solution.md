## Approach

An equal partition is possible only when the total sum is even. Reduce the problem to
finding a subset whose sum is half of the total. A one-dimensional boolean array tracks
reachable sums, and iterating it backward ensures each input value is used at most once.

## Complexity Analysis

- **Time Complexity:** O(n * S), where `S` is half of the total sum.
- **Space Complexity:** O(S).

## Implementation

```python
from typing import List


class Solution:
    def canPartition(self, nums: List[int]) -> bool:
        total = sum(nums)
        if total % 2:
            return False

        target = total // 2
        reachable = [False] * (target + 1)
        reachable[0] = True
        for num in nums:
            for value in range(target, num - 1, -1):
                reachable[value] = reachable[value] or reachable[value - num]
            if reachable[target]:
                return True
        return False
```

## Java Solution

```java
class Solution {
    public boolean canPartition(int[] nums) {
        int sum = 0;
        for (int num : nums) sum += num;
        if ((sum & 1) == 1) return false;

        int target = sum / 2;
        boolean[] reachable = new boolean[target + 1];
        reachable[0] = true;
        for (int num : nums) {
            for (int value = target; value >= num; value--) {
                reachable[value] |= reachable[value - num];
            }
            if (reachable[target]) return true;
        }
        return false;
    }

}
```
