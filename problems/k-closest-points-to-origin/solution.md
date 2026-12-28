## Approach

Sort the points by squared Euclidean distance, which preserves the same ordering as the actual distance without computing square roots. Return the first `k` points; any ordering among points tied at the cutoff is valid.

## Complexity Analysis

- **Time Complexity:** O(n log n), where `n` is the number of points.
- **Space Complexity:** O(n) for the sorted copy and returned slice.

## Implementation

```python
from typing import List


class Solution:
    def kClosest(self, points: List[List[int]], k: int) -> List[List[int]]:
        return sorted(points, key=lambda point: point[0] * point[0] + point[1] * point[1])[:k]
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int[][] kClosest(int[][] points, int k) {
        PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> {
            int byDistance = Long.compare(distance(b), distance(a));
            if (byDistance != 0) return byDistance;
            int byX = Integer.compare(b[0], a[0]);
            return byX != 0 ? byX : Integer.compare(b[1], a[1]);
        });

        for (int[] point : points) {
            heap.offer(point.clone());
            if (heap.size() > k) heap.poll();
        }

        int[][] result = new int[k][2];
        for (int i = 0; i < k; i++) result[i] = heap.poll();
        return result;
    }

    private static long distance(int[] point) {
        return (long) point[0] * point[0] + (long) point[1] * point[1];
    }

}
```
