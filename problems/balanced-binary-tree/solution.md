## Approach

Use iterative postorder so child heights are available before their parent is checked. If any node's child heights differ by more than one, return `False`; otherwise store its height and continue. This avoids recursion-depth limits on tall valid inputs.

## Complexity Analysis

- **Time Complexity:** O(n).
- **Space Complexity:** O(n) for the traversal order and height table.

## Implementation

```python
class Solution:
    def isBalanced(self, root) -> bool:
        if root is None:
            return True

        order = []
        stack = [root]
        while stack:
            node = stack.pop()
            order.append(node)
            if node.left is not None:
                stack.append(node.left)
            if node.right is not None:
                stack.append(node.right)

        heights = {}
        for node in reversed(order):
            left = heights.get(node.left, 0)
            right = heights.get(node.right, 0)
            if abs(left - right) > 1:
                return False
            heights[node] = 1 + max(left, right)
        return True
```

## Java Solution

```java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Deque;
import java.util.IdentityHashMap;
import java.util.List;
import java.util.Map;

class Solution {
    public boolean isBalanced(TreeNode root) {
        if (root == null) return true;

        List<TreeNode> order = new ArrayList<>();
        Deque<TreeNode> stack = new ArrayDeque<>();
        stack.push(root);
        while (!stack.isEmpty()) {
            TreeNode node = stack.pop();
            order.add(node);
            if (node.left != null) stack.push(node.left);
            if (node.right != null) stack.push(node.right);
        }

        Map<TreeNode, Integer> heights = new IdentityHashMap<>();
        for (int i = order.size() - 1; i >= 0; i--) {
            TreeNode node = order.get(i);
            int leftHeight = node.left == null ? 0 : heights.get(node.left);
            int rightHeight = node.right == null ? 0 : heights.get(node.right);
            if (Math.abs(leftHeight - rightHeight) > 1) return false;
            heights.put(node, 1 + Math.max(leftHeight, rightHeight));
        }
        return true;
    }

}
```
