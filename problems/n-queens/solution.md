## Approach

Place one queen in each row and backtrack whenever a candidate column or diagonal is occupied. Boolean arrays track columns and the two diagonal families in O(1) per check. Once all rows are assigned, convert the queen positions into the required string board.

## Complexity Analysis

- **Time Complexity:** O(n! + S * n^2), where `S` is the number of valid boards and each output board takes O(n^2) to construct.
- **Space Complexity:** O(n) auxiliary recursion and occupancy space, excluding the O(S * n^2) output.

## Implementation

```python
from typing import List


class Solution:
    def solveNQueens(self, n: int) -> List[List[str]]:
        result: List[List[str]] = []
        queens = [-1] * n
        columns = [False] * n
        descending = [False] * (2 * n - 1)
        ascending = [False] * (2 * n - 1)

        def place(row: int) -> None:
            if row == n:
                result.append([
                    "." * col + "Q" + "." * (n - col - 1)
                    for col in queens
                ])
                return
            for col in range(n):
                down = row - col + n - 1
                up = row + col
                if columns[col] or descending[down] or ascending[up]:
                    continue
                queens[row] = col
                columns[col] = descending[down] = ascending[up] = True
                place(row + 1)
                columns[col] = descending[down] = ascending[up] = False

        place(0)
        return result
```

## Java Solution

```java
import java.util.*;

class Solution {
    public List<List<String>> solveNQueens(int n) {
        List<List<String>> result = new ArrayList<>();
        int[] queens = new int[n];
        boolean[] columns = new boolean[n];
        boolean[] descending = new boolean[2 * n - 1];
        boolean[] ascending = new boolean[2 * n - 1];
        placeQueens(0, n, queens, columns, descending, ascending, result);
        return result;
    }

    private void placeQueens(int row, int n, int[] queens, boolean[] columns,
                             boolean[] descending, boolean[] ascending,
                             List<List<String>> result) {
        if (row == n) {
            List<String> board = new ArrayList<>(n);
            for (int r = 0; r < n; r++) {
                char[] cells = new char[n];
                Arrays.fill(cells, '.');
                cells[queens[r]] = 'Q';
                board.add(new String(cells));
            }
            result.add(board);
            return;
        }

        for (int col = 0; col < n; col++) {
            int descendingIndex = row - col + n - 1;
            int ascendingIndex = row + col;
            if (columns[col] || descending[descendingIndex] || ascending[ascendingIndex]) continue;
            queens[row] = col;
            columns[col] = true;
            descending[descendingIndex] = true;
            ascending[ascendingIndex] = true;
            placeQueens(row + 1, n, queens, columns, descending, ascending, result);
            columns[col] = false;
            descending[descendingIndex] = false;
            ascending[ascendingIndex] = false;
        }
    }

}
```
