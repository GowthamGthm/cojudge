## Approach
Sweep line algorithm: sort start and end times separately, then advance through them with two pointers. Each start increments the concurrent meeting count, each end decrements it. Track the maximum count.

## Complexity Analysis
- **Time Complexity:** O(n log n)
- **Space Complexity:** O(n)

## Implementation
```python
from typing import List
class Solution:
    def minMeetingRooms(self, intervals: List[List[int]]) -> int:
        starts = sorted(i[0] for i in intervals)
        ends = sorted(i[1] for i in intervals)
        s = e = 0
        cnt = 0
        res = 0
        while s < len(starts):
            if starts[s] < ends[e]:
                cnt += 1
                s += 1
            else:
                cnt -= 1
                e += 1
            res = max(res, cnt)
        return res
```

## Java Solution

```java
import java.util.*;
class Solution {
    public int minMeetingRooms(int[][] intervals) {
        if (intervals == null || intervals.length == 0) return 0;
        int n = intervals.length;
        int[] starts = new int[n], ends = new int[n];
        for (int i = 0; i < n; i++) { starts[i] = intervals[i][0]; ends[i] = intervals[i][1]; }
        Arrays.sort(starts); Arrays.sort(ends);
        int i = 0, j = 0, rooms = 0, maxRooms = 0;
        while (i < n) {
            if (starts[i] < ends[j]) { rooms++; i++; }
            else { rooms--; j++; }
            maxRooms = Math.max(maxRooms, rooms);
        }
        return maxRooms;
    }

}
```
