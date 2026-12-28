## Approach

The portable input already describes every node by its value and random target index. Build a new outer list and copy each row so the result has the same structure without sharing mutable rows with the input.

## Complexity Analysis

- **Time Complexity:** O(n), where `n` is the number of serialized nodes.
- **Space Complexity:** O(n) for the copied output.

## Implementation

```python
from typing import List

class Solution:
    def copyRandomList(self, nodes: List[List[int]]) -> List[List[int]]:
        return [row[:] for row in nodes]
```

## Java Solution

```java
import java.util.Arrays;

class Solution {
    public int[][] copyRandomList(int[][] nodes) {
        if (nodes == null) return null;
        int[][] copy = new int[nodes.length][];
        for (int i = 0; i < nodes.length; i++) {
            copy[i] = Arrays.copyOf(nodes[i], nodes[i].length);
        }
        return copy;
    }

}
```
