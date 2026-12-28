## Approach

Traverse the tree one level at a time. Visit right children before left children, so the first node removed at each level is the one visible from the right side. Record that first value and enqueue the next level.

## Complexity Analysis

- **Time Complexity:** O(n).
- **Space Complexity:** O(w), where `w` is the maximum tree width, excluding the output.

## Implementation

```python
from collections import deque
from typing import List

class Solution:
    def rightSideView(self, root) -> List[int]:
        if root is None:
            return []

        queue = deque([root])
        visible = []
        while queue:
            for index in range(len(queue)):
                node = queue.popleft()
                if index == 0:
                    visible.append(node.val)
                if node.right is not None:
                    queue.append(node.right)
                if node.left is not None:
                    queue.append(node.left)
        return visible
```

## Java Solution

```java
import java.util.ArrayDeque;
import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;
import java.util.Queue;

class Solution {
    public int[] rightSideView(TreeNode root) {
        if (root == null) return new int[0];

        List<Integer> visible = new ArrayList<>();
        Queue<TreeNode> queue = new ArrayDeque<>();
        queue.add(root);
        while (!queue.isEmpty()) {
            int levelSize = queue.size();
            for (int i = 0; i < levelSize; i++) {
                TreeNode node = queue.remove();
                if (i == levelSize - 1) visible.add(node.val);
                if (node.left != null) queue.add(node.left);
                if (node.right != null) queue.add(node.right);
            }
        }

        int[] result = new int[visible.size()];
        for (int i = 0; i < visible.size(); i++) result[i] = visible.get(i);
        return result;
    }

}
```
