## Approach

Store point multiplicities in maps grouped by y-coordinate. For each `count` query `[x, y]`, enumerate every stored point `[other_x, y]` on the same row; its horizontal distance determines the two possible opposite rows. Multiply the frequencies of the three required stored corners, and append results only for `count` operations as required by the portable function adaptation.

## Complexity Analysis

- **Time Complexity:** O(1) average for each `add` and O(k) for each `count`, where k is the number of distinct x-coordinates stored on the query row.
- **Space Complexity:** O(p + q), where p is the number of distinct stored points and q is the number of count results.

## Implementation

```python
from typing import Dict, List


class Solution:
    def runDetectSquares(
        self, operations: List[str], points: List[List[int]]
    ) -> List[int]:
        rows: Dict[int, Dict[int, int]] = {}
        result: List[int] = []

        def frequency(y: int, x: int) -> int:
            return rows.get(y, {}).get(x, 0)

        for index in range(1, len(operations)):
            x, y = points[index]
            if operations[index] == "add":
                row = rows.setdefault(y, {})
                row[x] = row.get(x, 0) + 1
                continue

            total = 0
            for other_x, same_row_count in rows.get(y, {}).items():
                if other_x == x:
                    continue
                side = other_x - x
                total += (
                    same_row_count
                    * frequency(y + side, x)
                    * frequency(y + side, other_x)
                )
                total += (
                    same_row_count
                    * frequency(y - side, x)
                    * frequency(y - side, other_x)
                )
            result.append(total)
        return result
```

## Java Solution

```java
import java.util.ArrayList;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public int[] runDetectSquares(String[] operations, int[][] points) {
        DetectSquares squares = new DetectSquares();
        List<Integer> counts = new ArrayList<>();

        for (int i = 1; i < operations.length; i++) {
            if (operations[i].equals("add")) {
                squares.add(points[i]);
            } else if (operations[i].equals("count")) {
                counts.add((int) squares.count(points[i]));
            }
        }

        int[] result = new int[counts.size()];
        for (int i = 0; i < counts.size(); i++) result[i] = counts.get(i);
        return result;
    }

    private static class DetectSquares {
        private final Map<Integer, Map<Integer, Integer>> rows = new HashMap<>();

        void add(int[] point) {
            rows.computeIfAbsent(point[1], ignored -> new HashMap<>())
                .merge(point[0], 1, Integer::sum);
        }

        long count(int[] point) {
            int x = point[0];
            int y = point[1];
            Map<Integer, Integer> sameRow = rows.get(y);
            if (sameRow == null) return 0;

            long total = 0;
            for (Map.Entry<Integer, Integer> entry : sameRow.entrySet()) {
                int otherX = entry.getKey();
                if (otherX == x) continue;

                int side = otherX - x;
                total += (long) entry.getValue()
                    * frequency(y + side, x)
                    * frequency(y + side, otherX);
                total += (long) entry.getValue()
                    * frequency(y - side, x)
                    * frequency(y - side, otherX);
            }
            return total;
        }

        private int frequency(int y, int x) {
            Map<Integer, Integer> row = rows.get(y);
            return row == null ? 0 : row.getOrDefault(x, 0);
        }
    }
}
```
