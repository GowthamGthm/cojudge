## Approach

Perform DFS from the Pacific (top/left edges) and Atlantic (bottom/right edges) oceans, marking reachable cells by flowing uphill. Cells reachable from both oceans are the answer.

## Complexity Analysis

- **Time Complexity:** O(m * n)
- **Space Complexity:** O(m * n)

## Implementation

```python
from typing import List
class Solution:
    def pacificAtlantic(self, heights: List[List[int]]) -> List[List[int]]:
        m, n = len(heights), len(heights[0])
        pac = [[False] * n for _ in range(m)]
        atl = [[False] * n for _ in range(m)]
        def dfs(i, j, ocean):
            ocean[i][j] = True
            for di, dj in ((1,0),(-1,0),(0,1),(0,-1)):
                ni, nj = i + di, j + dj
                if 0 <= ni < m and 0 <= nj < n and not ocean[ni][nj] and heights[ni][nj] >= heights[i][j]:
                    dfs(ni, nj, ocean)
        for i in range(m):
            dfs(i, 0, pac)
            dfs(i, n - 1, atl)
        for j in range(n):
            dfs(0, j, pac)
            dfs(m - 1, j, atl)
        res = []
        for i in range(m):
            for j in range(n):
                if pac[i][j] and atl[i][j]:
                    res.append([i, j])
        return res
```

## Java Solution

```java
import java.util.*;
class Solution {
    private static final int[][] DIRS = {{1,0},{-1,0},{0,1},{0,-1}};

    public int[][] pacificAtlantic(int[][] heights) {
        int m = heights.length;
        if (m == 0) return new int[0][0];
        int n = heights[0].length;
        boolean[][] pac = bfsFromEdges(heights, true);
        boolean[][] atl = bfsFromEdges(heights, false);
        List<int[]> res = new ArrayList<>();
        for (int r = 0; r < m; r++) {
            for (int c = 0; c < n; c++) {
                if (pac[r][c] && atl[r][c]) res.add(new int[]{r,c});
            }
        }
        int[][] out = new int[res.size()][2];
        for (int i = 0; i < res.size(); i++) out[i] = res.get(i);
        return out;
    }

    private boolean[][] bfsFromEdges(int[][] h, boolean pacific) {
        int m = h.length, n = h[0].length;
        boolean[][] vis = new boolean[m][n];
        Deque<int[]> dq = new ArrayDeque<>();
        if (pacific) {
            for (int c = 0; c < n; c++) { vis[0][c] = true; dq.add(new int[]{0,c}); }
            for (int r = 0; r < m; r++) { vis[r][0] = true; dq.add(new int[]{r,0}); }
        } else {
            for (int c = 0; c < n; c++) { vis[m-1][c] = true; dq.add(new int[]{m-1,c}); }
            for (int r = 0; r < m; r++) { vis[r][n-1] = true; dq.add(new int[]{r,n-1}); }
        }
        while (!dq.isEmpty()) {
            int[] cur = dq.poll();
            int r = cur[0], c = cur[1];
            for (int[] d : DIRS) {
                int nr = r + d[0], nc = c + d[1];
                if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                if (vis[nr][nc]) continue;
                if (h[nr][nc] >= h[r][c]) { // reverse flow: can climb to higher/equal
                    vis[nr][nc] = true;
                    dq.add(new int[]{nr,nc});
                }
            }
        }
        return vis;
    }

}
```
