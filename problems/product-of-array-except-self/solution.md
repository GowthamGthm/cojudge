## Approach

Compute prefix products left-to-right, storing intermediate results in the output array. Then multiply by suffix products right-to-left to get the final result.

## Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(1) excluding output

## Implementation

```python
from typing import List
class Solution:
    def productExceptSelf(self, nums: List[int]) -> List[int]:
        n = len(nums)
        res = [1] * n
        prefix = 1
        for i in range(n):
            res[i] = prefix
            prefix *= nums[i]
        suffix = 1
        for i in range(n - 1, -1, -1):
            res[i] *= suffix
            suffix *= nums[i]
        return res
```

## Java Solution

```java
import java.util.*;
class Solution {
    // Core solution: O(n) time, O(1) extra space (output array not counted)
    public int[] productExceptSelf(int[] nums) {
        int n = nums.length;
        if (n == 0) return new int[]{};
        int[] ans = new int[n];
        // prefix products
        ans[0] = 1;
        for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];
        // suffix product accumulator
        int suf = 1;
        for (int i = n - 1; i >= 0; i--) {
            ans[i] = ans[i] * suf;
            suf *= nums[i];
        }
        return ans;
    }
    // Validation helper consistent with other problems
    
}
```
