## Approach

The first element of preorder is the root; find its index in inorder to split left and right subtrees recursively.

## Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(n)

## Implementation

```python
from typing import List, Optional
class Solution:
    def buildTree(self, preorder: List[int], inorder: List[int]) -> Optional[TreeNode]:
        idx_map = {v: i for i, v in enumerate(inorder)}
        self.pre_idx = 0
        def build(l, r):
            if l > r:
                return None
            val = preorder[self.pre_idx]
            self.pre_idx += 1
            node = TreeNode(val)
            mid = idx_map[val]
            node.left = build(l, mid - 1)
            node.right = build(mid + 1, r)
            return node
        return build(0, len(inorder) - 1)
```

## Java Solution

```java
import java.util.*;
class Solution {
    public TreeNode buildTree(int[] preorder, int[] inorder) {
        if (preorder == null || inorder == null || preorder.length != inorder.length) return null;
        Map<Integer, Integer> idx = new HashMap<>();
        for (int i = 0; i < inorder.length; i++) idx.put(inorder[i], i);
        return helper(preorder, 0, preorder.length - 1, inorder, 0, inorder.length - 1, idx);
    }

    private TreeNode helper(int[] pre, int ps, int pe, int[] in, int is, int ie, Map<Integer, Integer> idx) {
        if (ps > pe || is > ie) return null;
        int rootVal = pre[ps];
        TreeNode root = new TreeNode(rootVal);
        int mid = idx.get(rootVal);
        int leftSize = mid - is;
        root.left = helper(pre, ps + 1, ps + leftSize, in, is, mid - 1, idx);
        root.right = helper(pre, ps + leftSize + 1, pe, in, mid + 1, ie, idx);
        return root;
    }

}
```
