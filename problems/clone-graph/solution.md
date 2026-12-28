## Approach

BFS traversal using a hashmap from original to cloned nodes to avoid cycles and ensure each node is cloned exactly once.

## Complexity Analysis

- **Time Complexity:** O(V+E)
- **Space Complexity:** O(V)

## Implementation

```python
from typing import Optional
from collections import deque
class Solution:
    def cloneGraph(self, node: Optional['GraphNode']) -> Optional['GraphNode']:
        if not node:
            return None
        m = {}
        q = deque([node])
        m[node] = GraphNode(node.val)
        while q:
            cur = q.popleft()
            for nb in cur.neighbors:
                if nb not in m:
                    m[nb] = GraphNode(nb.val)
                    q.append(nb)
                m[cur].neighbors.append(m[nb])
        return m[node]
```

## Java Solution

```java
import java.util.*;
class Solution {
    public GraphNode cloneGraph(GraphNode node) {
        if (node == null) return null;
        Map<GraphNode, GraphNode> map = new HashMap<>();
        Queue<GraphNode> q = new LinkedList<>();
        q.add(node);
        map.put(node, new GraphNode(node.val));
        while (!q.isEmpty()) {
            GraphNode cur = q.poll();
            for (GraphNode neighbor : cur.neighbors) {
                if (!map.containsKey(neighbor)) {
                    map.put(neighbor, new GraphNode(neighbor.val));
                    q.add(neighbor);
                }
                map.get(cur).neighbors.add(map.get(neighbor));
            }
        }
        return map.get(node);
    }

}
```
