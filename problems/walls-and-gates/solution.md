## Approach

Copy the matrix for the return-value adaptation, then put every gate into one breadth-first-search queue. Expanding all gates together visits each empty room first from its nearest gate. Assign a distance only when the cell still has the empty-room sentinel, which also prevents repeated work and leaves unreachable rooms unchanged.

## Complexity Analysis

- **Time Complexity:** O(m * n), because every room enters the queue at most once.
- **Space Complexity:** O(m * n) for the returned copy and the breadth-first-search queue.

## Implementation

```python
from collections import deque
from typing import List


class Solution:
    def wallsAndGates(self, rooms: List[List[int]]) -> List[List[int]]:
        result = [row.copy() for row in rooms]
        rows, cols = len(result), len(result[0])
        queue = deque(
            (row, col)
            for row in range(rows)
            for col in range(cols)
            if result[row][col] == 0
        )
        while queue:
            row, col = queue.popleft()
            for row_step, col_step in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                next_row = row + row_step
                next_col = col + col_step
                if not (0 <= next_row < rows and 0 <= next_col < cols):
                    continue
                if result[next_row][next_col] != 2147483647:
                    continue
                result[next_row][next_col] = result[row][col] + 1
                queue.append((next_row, next_col))
        return result
```

## Java Solution

```java
import java.util.*;

class Solution {
    private static final int EMPTY = 2147483647;
    private static final int[][] DIRECTIONS = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    public int[][] wallsAndGates(int[][] rooms) {
        int[][] result = deepCopy(rooms);
        int rows = result.length;
        int cols = result[0].length;
        Deque<int[]> queue = new ArrayDeque<>();
        for (int row = 0; row < rows; row++) {
            for (int col = 0; col < cols; col++) {
                if (result[row][col] == 0) queue.add(new int[]{row, col});
            }
        }

        while (!queue.isEmpty()) {
            int[] cell = queue.remove();
            for (int[] direction : DIRECTIONS) {
                int nextRow = cell[0] + direction[0];
                int nextCol = cell[1] + direction[1];
                if (nextRow < 0 || nextRow >= rows || nextCol < 0 || nextCol >= cols) continue;
                if (result[nextRow][nextCol] != EMPTY) continue;
                result[nextRow][nextCol] = result[cell[0]][cell[1]] + 1;
                queue.add(new int[]{nextRow, nextCol});
            }
        }
        return result;
    }

    private int[][] deepCopy(int[][] matrix) {
        int[][] copy = new int[matrix.length][];
        for (int i = 0; i < matrix.length; i++) copy[i] = matrix[i].clone();
        return copy;
    }
}
```
