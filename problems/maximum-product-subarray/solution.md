## Approach
Track both the maximum and minimum product ending at each position, since a negative number can flip the minimum into the maximum. At each step, compute the new candidates and update the global result.

## Complexity Analysis
- **Time Complexity:** O(n)
- **Space Complexity:** O(1)

## Implementation
```python
from typing import List
class Solution:
    def maxProduct(self, nums: List[int]) -> int:
        res = max(nums)
        cur_min = cur_max = 1
        for n in nums:
            tmp = cur_max * n
            cur_max = max(tmp, cur_min * n, n)
            cur_min = min(tmp, cur_min * n, n)
            res = max(res, cur_max)
        return res
```

## Java Solution

```java
import java.util.*;
class Solution {
    // Dynamic programming tracking current max and min products
    public int maxProduct(int[] nums) {
        if (nums == null || nums.length == 0) return 0;
        int curMax = nums[0], curMin = nums[0], ans = nums[0];
        for (int i = 1; i < nums.length; i++) {
            int x = nums[i];
            if (x < 0) { // swap when negative flips signs
                int tmp = curMax; curMax = curMin; curMin = tmp;
            }
            curMax = Math.max(x, curMax * x);
            curMin = Math.min(x, curMin * x);
            ans = Math.max(ans, curMax);
        }
        return ans;
    }
    
}
```
