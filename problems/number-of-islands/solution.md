## Approach

Iterate through the grid and whenever a land cell (1) is found, increment the island count and use DFS to sink the entire connected component by marking visited cells as 0.

## Complexity Analysis

- **Time Complexity:** O(m * n)
- **Space Complexity:** O(m * n) worst-case recursion depth

## Implementation

```python
from typing import List
class Solution:
    def numIslands(self, grid: List[List[int]]) -> int:
        if not grid or not grid[0]:
            return 0
        m, n = len(grid), len(grid[0])
        def dfs(i, j):
            if i < 0 or i >= m or j < 0 or j >= n or grid[i][j] != 1:
                return
            grid[i][j] = 0
            dfs(i + 1, j)
            dfs(i - 1, j)
            dfs(i, j + 1)
            dfs(i, j - 1)
        cnt = 0
        for i in range(m):
            for j in range(n):
                if grid[i][j] == 1:
                    cnt += 1
                    dfs(i, j)
        return cnt
```

## Java Solution

```java
import java.util.*;
class Solution {
    private static final int[][] DIRS = {{1,0},{-1,0},{0,1},{0,-1}};

    public int numIslands(int[][] grid) {
        if (grid == null || grid.length == 0) return 0;
        int m = grid.length, n = grid[0].length;
        boolean[][] vis = new boolean[m][n];
        int count = 0;
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (grid[r][c] == 1 && !vis[r][c]) {
                    count++;
                    Deque<int[]> dq = new ArrayDeque<>();
                    dq.add(new int[]{r,c});
                    vis[r][c] = true;
                    while (!dq.isEmpty()) {
                        int[] cur = dq.poll();
                        for (int[] d : DIRS) {
                            int nr = cur[0] + d[0], nc = cur[1] + d[1];
                            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                            if (vis[nr][nc] || grid[nr][nc] == 0) continue;
                            vis[nr][nc] = true;
                            dq.add(new int[]{nr,nc});
                        }
                    }
                }
            }
        }
        return count;
    }

}
```
