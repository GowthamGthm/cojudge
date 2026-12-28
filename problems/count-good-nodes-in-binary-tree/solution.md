## Approach

Perform an iterative depth-first traversal while carrying the maximum value seen on each root-to-node path. A node is good when its value is at least that maximum. Push each child together with the updated maximum.

## Complexity Analysis

- **Time Complexity:** O(n).
- **Space Complexity:** O(h), where `h` is the tree height, for the DFS stack.

## Implementation

```python
class Solution:
    def goodNodes(self, root) -> int:
        if root is None:
            return 0

        stack = [(root, root.val)]
        count = 0
        while stack:
            node, path_maximum = stack.pop()
            if node.val >= path_maximum:
                count += 1
            next_maximum = max(path_maximum, node.val)
            if node.left is not None:
                stack.append((node.left, next_maximum))
            if node.right is not None:
                stack.append((node.right, next_maximum))
        return count
```

## Java Solution

```java
import java.util.ArrayDeque;
import java.util.Deque;

class Solution {
    public int goodNodes(TreeNode root) {
        if (root == null) return 0;

        Deque<TreeNode> nodes = new ArrayDeque<>();
        Deque<Integer> pathMaximums = new ArrayDeque<>();
        nodes.push(root);
        pathMaximums.push(root.val);
        int count = 0;

        while (!nodes.isEmpty()) {
            TreeNode node = nodes.pop();
            int pathMaximum = pathMaximums.pop();
            if (node.val >= pathMaximum) count++;
            int nextMaximum = Math.max(pathMaximum, node.val);

            if (node.left != null) {
                nodes.push(node.left);
                pathMaximums.push(nextMaximum);
            }
            if (node.right != null) {
                nodes.push(node.right);
                pathMaximums.push(nextMaximum);
            }
        }
        return count;
    }

}
```
