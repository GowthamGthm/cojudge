## Approach

Sort a copy of the array in ascending order. The kth largest value is then at index `-k`, and duplicate values naturally occupy separate positions.

## Complexity Analysis

- **Time Complexity:** O(n log n), where `n` is `nums.length`.
- **Space Complexity:** O(n) for the sorted copy.

## Implementation

```python
from typing import List


class Solution:
    def findKthLargest(self, nums: List[int], k: int) -> int:
        return sorted(nums)[-k]
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int findKthLargest(int[] nums, int k) {
        PriorityQueue<Integer> heap = new PriorityQueue<>();
        for (int value : nums) {
            heap.offer(value);
            if (heap.size() > k) heap.poll();
        }
        return heap.peek();
    }

}
```
