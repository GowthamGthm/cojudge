## Approach

DFS post-order traversal where each node returns the max gain of a path ending at that node, while tracking the best path sum that goes through any node.

## Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(h) where h is tree height

## Implementation

```python
from typing import Optional
class Solution:
    def maxPathSum(self, root: Optional[TreeNode]) -> int:
        res = float('-inf')
        def dfs(node):
            nonlocal res
            if not node:
                return 0
            left = max(dfs(node.left), 0)
            right = max(dfs(node.right), 0)
            res = max(res, left + right + node.val)
            return node.val + max(left, right)
        dfs(root)
        return res
```

## Java Solution

```java
class Solution {
    private int best;

    public int maxPathSum(TreeNode root) {
        best = Integer.MIN_VALUE;
        dfs(root);
        return best;
    }

    private int dfs(TreeNode node) {
        if (node == null) return 0;
        int leftGain = Math.max(0, dfs(node.left));
        int rightGain = Math.max(0, dfs(node.right));
        best = Math.max(best, node.val + leftGain + rightGain);
        return node.val + Math.max(leftGain, rightGain);
    }

}
```
