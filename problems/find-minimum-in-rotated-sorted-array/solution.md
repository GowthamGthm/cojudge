## Approach

Binary search on the rotated array. Compare the middle element with the rightmost element to decide which half contains the minimum (pivot point).

## Complexity Analysis

- **Time Complexity:** O(log n), where n is the length of the array.
- **Space Complexity:** O(1), using only constant extra space.

## Implementation

```python
from typing import List
class Solution:
    def findMin(self, nums: List[int]) -> int:
        l, r = 0, len(nums) - 1
        while l < r:
            m = (l + r) // 2
            if nums[m] > nums[r]:
                l = m + 1
            else:
                r = m
        return nums[l]
```

## Java Solution

```java
class Solution {
    // Binary search on rotation pivot
    public int findMin(int[] nums) {
        if (nums == null || nums.length == 0) return 0;
        int l = 0, r = nums.length - 1;
        while (l < r) {
            if (nums[l] < nums[r]) return nums[l]; // already sorted
            int m = l + (r - l) / 2;
            if (nums[m] >= nums[l]) {
                l = m + 1;
            } else {
                r = m;
            }
        }
        return nums[l];
    }
    
}
```
