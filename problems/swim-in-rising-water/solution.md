## Approach

A path's required time is the maximum elevation visited along it. Run Dijkstra's algorithm where a state's cost is that maximum, and entering a neighbor changes the cost to `max(current_time, neighbor_elevation)`. The first time the bottom-right cell leaves the min-heap, its cost is the smallest possible path maximum.

## Complexity Analysis

- **Time Complexity:** O(N^2 log(N^2)) for an `N x N` grid.
- **Space Complexity:** O(N^2) for best costs and the heap.

## Implementation

```python
import heapq
from typing import List


class Solution:
    def swimInWater(self, grid: List[List[int]]) -> int:
        n = len(grid)
        best = [[float("inf")] * n for _ in range(n)]
        best[0][0] = grid[0][0]
        queue = [(grid[0][0], 0, 0)]

        while queue:
            time, row, col = heapq.heappop(queue)
            if time != best[row][col]:
                continue
            if row == n - 1 and col == n - 1:
                return time

            for row_step, col_step in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                next_row = row + row_step
                next_col = col + col_step
                if 0 <= next_row < n and 0 <= next_col < n:
                    next_time = max(time, grid[next_row][next_col])
                    if next_time < best[next_row][next_col]:
                        best[next_row][next_col] = next_time
                        heapq.heappush(queue, (next_time, next_row, next_col))

        return -1
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int swimInWater(int[][] grid) {
        int n = grid.length;
        boolean[][] visited = new boolean[n][n];
        PriorityQueue<int[]> queue = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));
        queue.add(new int[]{grid[0][0], 0, 0});
        int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

        while (!queue.isEmpty()) {
            int[] current = queue.remove();
            int time = current[0];
            int row = current[1];
            int col = current[2];
            if (visited[row][col]) continue;
            visited[row][col] = true;
            if (row == n - 1 && col == n - 1) return time;

            for (int[] direction : directions) {
                int nextRow = row + direction[0];
                int nextCol = col + direction[1];
                if (nextRow >= 0 && nextRow < n && nextCol >= 0 && nextCol < n
                        && !visited[nextRow][nextCol]) {
                    queue.add(new int[]{Math.max(time, grid[nextRow][nextCol]), nextRow, nextCol});
                }
            }
        }
        return -1;
    }

}
```
