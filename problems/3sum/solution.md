## Approach

Sort the array and use a fixed pointer i with two pointers l and r to find triplets that sum to zero. Skip duplicates to avoid duplicate triplets.

## Complexity Analysis

- **Time Complexity:** O(n²)
- **Space Complexity:** O(1)

## Implementation

```python
from typing import List
class Solution:
    def threeSum(self, nums: List[int]) -> List[List[int]]:
        nums.sort()
        n = len(nums)
        res = []
        for i in range(n - 2):
            if i > 0 and nums[i] == nums[i - 1]:
                continue
            l, r = i + 1, n - 1
            while l < r:
                s = nums[i] + nums[l] + nums[r]
                if s < 0:
                    l += 1
                elif s > 0:
                    r -= 1
                else:
                    res.append([nums[i], nums[l], nums[r]])
                    l += 1
                    r -= 1
                    while l < r and nums[l] == nums[l - 1]:
                        l += 1
                    while l < r and nums[r] == nums[r + 1]:
                        r -= 1
        return res
```

## Java Solution

```java
import java.util.*;
class Solution {
    // Returns all unique triplets that sum to zero as an array of arrays
    public int[][] threeSum(int[] nums) {
        List<int[]> res = new ArrayList<>();
        if (nums == null || nums.length < 3) return new int[][]{};
        Arrays.sort(nums);
        int n = nums.length;
        for (int i = 0; i < n - 2; i++) {
            if (i > 0 && nums[i] == nums[i - 1]) continue; // skip dup i
            int l = i + 1, r = n - 1;
            while (l < r) {
                int s = nums[i] + nums[l] + nums[r];
                if (s == 0) {
                    res.add(new int[]{nums[i], nums[l], nums[r]});
                    int lv = nums[l], rv = nums[r];
                    while (l < r && nums[l] == lv) l++;
                    while (l < r && nums[r] == rv) r--;
                } else if (s < 0) {
                    l++;
                } else {
                    r--;
                }
            }
        }
        int[][] out = new int[res.size()][];
        for (int i = 0; i < res.size(); i++) out[i] = res.get(i);
        return out;
    }

    // Compare ignoring ordering of triplets and elements within triplets.

}
```
