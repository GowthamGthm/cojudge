## Approach

A graph is a valid tree if and only if it has exactly `n - 1` edges and is fully connected. If the number of edges is not `n - 1`, we immediately return `False`. Otherwise, we perform a Depth-First Search (DFS) starting from node 0 to check if we can reach all nodes. If the traversal visits all `n` nodes, then the graph is a valid tree.

## Complexity Analysis

- **Time Complexity:** O(n) to build the adjacency list and perform DFS.
- **Space Complexity:** O(n) for the adjacency list and the recursion stack.

## Implementation

```python
from typing import List

class Solution:
    def validTree(self, n: int, edges: List[List[int]]) -> bool:
        if len(edges) != n - 1:
            return False
        
        # Build adjacency list
        adj = [[] for _ in range(n)]
        for u, v in edges:
            adj[u].append(v)
            adj[v].append(u)
        
        visited = [False] * n
        
        # DFS to traverse and check connectivity
        def dfs(node: int):
            visited[node] = True
            for neighbor in adj[node]:
                if not visited[neighbor]:
                    dfs(neighbor)
        
        dfs(0)
        return all(visited)
```

## Java Solution

```java
import java.util.*;
class Solution {
    static class DSU {
        int[] p, r;
        DSU(int n){ p=new int[n]; r=new int[n]; for(int i=0;i<n;i++) p[i]=i; }
        int f(int x){ return p[x]==x?x:(p[x]=f(p[x])); }
        boolean u(int a,int b){ a=f(a); b=f(b); if(a==b) return false; if(r[a]<r[b]){int t=a;a=b;b=t;} p[b]=a; if(r[a]==r[b]) r[a]++; return true; }
    }
    public boolean validTree(int n, int[][] edges) {
        if (edges.length != n - 1) return false;
        DSU d = new DSU(n);
        for (int[] e : edges) if (!d.u(e[0], e[1])) return false;
        return true; // n-1 edges and no cycle implies connected
    }
    
}
```
