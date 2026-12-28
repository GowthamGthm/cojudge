## Approach
Kadane's algorithm: maintain a running sum, resetting it to the current element if the running sum becomes smaller. Track the maximum running sum encountered.

## Complexity Analysis
- **Time Complexity:** O(n)
- **Space Complexity:** O(1)

## Implementation
```python
from typing import List
class Solution:
    def maxSubArray(self, nums: List[int]) -> int:
        res = cur = nums[0]
        for n in nums[1:]:
            cur = max(n, cur + n)
            res = max(res, cur)
        return res
```

## Java Solution

```java
import java.util.*;
class Solution {
    // Kadane's algorithm; returns 0 for empty input to keep behavior defined
    public int maxSubArray(int[] nums) {
        if (nums == null || nums.length == 0) return 0;
        int best = nums[0];
        int cur = nums[0];
        for (int i = 1; i < nums.length; i++) {
            cur = Math.max(nums[i], cur + nums[i]);
            best = Math.max(best, cur);
        }
        return best;
    }

    // Validation helper used by the judge
    
}
```
