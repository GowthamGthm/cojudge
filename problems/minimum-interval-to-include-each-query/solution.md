## Approach

Sort the intervals by left endpoint and process query indices in increasing query-value order. Before answering a query, add every interval whose left endpoint is at most the query to a min-heap keyed by `(length, right endpoint)`. Remove intervals whose right endpoint is before the query. The heap top is then the smallest interval containing that query, and storing answers by original index preserves query order.

## Complexity Analysis

- **Time Complexity:** O(n log n + q log q + (n + q) log n) for sorting and heap operations.
- **Space Complexity:** O(n + q) for the heap, sorted query indices, and result.

## Implementation

```python
import heapq
from typing import List


class Solution:
    def minInterval(self, intervals: List[List[int]], queries: List[int]) -> List[int]:
        intervals.sort()
        order = sorted(range(len(queries)), key=queries.__getitem__)
        answer = [-1] * len(queries)
        active = []
        interval_index = 0

        for query_index in order:
            query = queries[query_index]
            while interval_index < len(intervals) and intervals[interval_index][0] <= query:
                left, right = intervals[interval_index]
                heapq.heappush(active, (right - left + 1, right))
                interval_index += 1
            while active and active[0][1] < query:
                heapq.heappop(active)
            if active:
                answer[query_index] = active[0][0]
        return answer
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int[] minInterval(int[][] intervals, int[] queries) {
        int[][] sortedIntervals = new int[intervals.length][];
        for (int i = 0; i < intervals.length; i++) {
            sortedIntervals[i] = intervals[i].clone();
        }
        Arrays.sort(sortedIntervals, (a, b) -> Integer.compare(a[0], b[0]));

        Integer[] queryOrder = new Integer[queries.length];
        for (int i = 0; i < queries.length; i++) queryOrder[i] = i;
        Arrays.sort(queryOrder, (a, b) -> Integer.compare(queries[a], queries[b]));

        PriorityQueue<long[]> active = new PriorityQueue<>((a, b) -> {
            int bySize = Long.compare(a[0], b[0]);
            return bySize != 0 ? bySize : Long.compare(a[1], b[1]);
        });
        int[] answer = new int[queries.length];
        Arrays.fill(answer, -1);
        int intervalIndex = 0;

        for (int queryIndex : queryOrder) {
            int query = queries[queryIndex];
            while (intervalIndex < sortedIntervals.length
                    && sortedIntervals[intervalIndex][0] <= query) {
                int left = sortedIntervals[intervalIndex][0];
                int right = sortedIntervals[intervalIndex][1];
                active.offer(new long[]{(long) right - left + 1, right});
                intervalIndex++;
            }
            while (!active.isEmpty() && active.peek()[1] < query) {
                active.poll();
            }
            if (!active.isEmpty()) answer[queryIndex] = (int) active.peek()[0];
        }
        return answer;
    }

}
```
