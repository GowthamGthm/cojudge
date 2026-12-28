## Approach

Sort intervals by end time and greedily select the interval that finishes earliest. Whenever a new interval starts before the last selected interval ends, count it as an overlap to remove.

## Complexity Analysis

- **Time Complexity:** O(n log n)
- **Space Complexity:** O(1)

## Implementation

```python
from typing import List
class Solution:
    def eraseOverlapIntervals(self, intervals: List[List[int]]) -> int:
        intervals.sort(key=lambda x: x[1])
        cnt = 0
        end = float('-inf')
        for s, e in intervals:
            if s < end:
                cnt += 1
            else:
                end = e
        return cnt
```

## Java Solution

```java
import java.util.*;
class Solution {
    public int eraseOverlapIntervals(int[][] intervals) {
        if (intervals == null || intervals.length == 0) return 0;
        Arrays.sort(intervals, (a,b) -> a[1] != b[1] ? Integer.compare(a[1], b[1]) : Integer.compare(a[0], b[0]));
        int count = 0; // count of non-overlapping kept
        int end = Integer.MIN_VALUE;
        for (int[] in : intervals) {
            if (in[0] >= end) {
                count++;
                end = in[1];
            }
        }
        return intervals.length - count;
    }

}
```
