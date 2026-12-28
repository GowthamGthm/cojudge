## Approach

Maintain one set for each row, column, and `3 x 3` box. For every filled cell,
check all three corresponding sets before inserting the digit; a prior match
means the board is invalid.

## Complexity Analysis

- **Time Complexity:** `O(1)` because the board always contains 81 cells.
- **Space Complexity:** `O(1)` because there are always 27 sets holding at most nine digits each.

## Implementation

```python
from typing import List


class Solution:
    def isValidSudoku(self, board: List[str]) -> bool:
        rows = [set() for _ in range(9)]
        columns = [set() for _ in range(9)]
        boxes = [set() for _ in range(9)]
        for row in range(9):
            for column in range(9):
                cell = board[row][column]
                if cell == ".":
                    continue
                box = (row // 3) * 3 + column // 3
                if cell in rows[row] or cell in columns[column] or cell in boxes[box]:
                    return False
                rows[row].add(cell)
                columns[column].add(cell)
                boxes[box].add(cell)
        return True
```

## Java Solution

```java
class Solution {
    public boolean isValidSudoku(String[] board) {
        if (board == null || board.length != 9) return false;

        int[] rows = new int[9];
        int[] columns = new int[9];
        int[] boxes = new int[9];
        for (int row = 0; row < 9; row++) {
            if (board[row] == null || board[row].length() != 9) return false;
            for (int column = 0; column < 9; column++) {
                char cell = board[row].charAt(column);
                if (cell == '.') continue;
                if (cell < '1' || cell > '9') return false;

                int bit = 1 << (cell - '1');
                int box = (row / 3) * 3 + column / 3;
                if ((rows[row] & bit) != 0
                        || (columns[column] & bit) != 0
                        || (boxes[box] & bit) != 0) {
                    return false;
                }
                rows[row] |= bit;
                columns[column] |= bit;
                boxes[box] |= bit;
            }
        }
        return true;
    }

}
```
