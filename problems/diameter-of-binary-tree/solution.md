## Approach

Compute node heights in postorder without recursion. First collect nodes with an explicit stack, then process that order backward so both child heights are known. The longest path through a node is its left height plus its right height; track the largest such value.

## Complexity Analysis

- **Time Complexity:** O(n).
- **Space Complexity:** O(n) for the traversal order and height table.

## Implementation

```python
class Solution:
    def diameterOfBinaryTree(self, root) -> int:
        if root is None:
            return 0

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
        diameter = 0
        for node in reversed(order):
            left = heights.get(node.left, 0)
            right = heights.get(node.right, 0)
            diameter = max(diameter, left + right)
            heights[node] = 1 + max(left, right)
        return diameter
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
    public int diameterOfBinaryTree(TreeNode root) {
        if (root == null) return 0;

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
        int diameter = 0;
        for (int i = order.size() - 1; i >= 0; i--) {
            TreeNode node = order.get(i);
            int leftHeight = node.left == null ? 0 : heights.get(node.left);
            int rightHeight = node.right == null ? 0 : heights.get(node.right);
            diameter = Math.max(diameter, leftHeight + rightHeight);
            heights.put(node, 1 + Math.max(leftHeight, rightHeight));
        }
        return diameter;
    }

}
```
