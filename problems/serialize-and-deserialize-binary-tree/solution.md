## Approach

Use BFS level-order traversal to serialize the tree into a string with null placeholders, then deserialize by rebuilding nodes level by level from the same format.

## Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(n)

## Implementation

```python
from typing import Optional
class Codec:
    def serialize(self, root: Optional[TreeNode]) -> str:
        if not root:
            return '[]'
        res = []
        q = [root]
        while q:
            node = q.pop(0)
            if node:
                res.append(str(node.val))
                q.append(node.left)
                q.append(node.right)
            else:
                res.append('null')
        while res and res[-1] == 'null':
            res.pop()
        return '[' + ','.join(res) + ']'
    def deserialize(self, data: str) -> Optional[TreeNode]:
        if data == '[]':
            return None
        vals = data[1:-1].split(',')
        root = TreeNode(int(vals[0]))
        q = [root]
        i = 1
        while q and i < len(vals):
            node = q.pop(0)
            if vals[i] != 'null':
                node.left = TreeNode(int(vals[i]))
                q.append(node.left)
            i += 1
            if i < len(vals) and vals[i] != 'null':
                node.right = TreeNode(int(vals[i]))
                q.append(node.right)
            i += 1
        return root
class Solution:
    def solve(self, root: Optional[TreeNode]) -> Optional[TreeNode]:
        ser = Codec()
        deser = Codec()
        return deser.deserialize(ser.serialize(root))
```

## Java Solution

```java
import java.util.*;
class Solution {
    public TreeNode solve(TreeNode root) {
        Codec ser = new Codec();
        Codec deser = new Codec();
        return deser.deserialize(ser.serialize(root));
    }

    class Codec {
        public String serialize(TreeNode root) {
            if (root == null) return "[]";
            StringBuilder sb = new StringBuilder();
            sb.append("[");
            Queue<TreeNode> q = new LinkedList<>();
            q.add(root);
            while (!q.isEmpty()) {
                TreeNode node = q.poll();
                if (sb.length() > 1) sb.append(",");
                if (node == null) {
                    sb.append("null");
                } else {
                    sb.append(node.val);
                    q.add(node.left);
                    q.add(node.right);
                }
            }
            sb.append("]");
            return sb.toString();
        }

        public TreeNode deserialize(String data) {
            if (data == null || data.equals("[]")) return null;
            String t = data.trim();
            if (t.startsWith("[")) t = t.substring(1);
            if (t.endsWith("]")) t = t.substring(0, t.length() - 1);
            List<String> tokens = new ArrayList<>();
            StringBuilder cur = new StringBuilder();
            for (int i = 0; i < t.length(); i++) {
                char c = t.charAt(i);
                if (c == ',') {
                    String part = cur.toString().trim();
                    if (part.length() > 0) tokens.add(part);
                    cur.setLength(0);
                } else {
                    cur.append(c);
                }
            }
            String last = cur.toString().trim();
            if (last.length() > 0) tokens.add(last);
            if (tokens.isEmpty()) return null;

            int idx = 0;
            String first = tokens.get(idx++);
            if (first.equals("null") || first.equals("None")) return null;
            TreeNode root = new TreeNode(Integer.parseInt(first));
            Queue<TreeNode> q = new LinkedList<>();
            q.add(root);
            while (!q.isEmpty() && idx < tokens.size()) {
                TreeNode node = q.poll();
                String lv = tokens.get(idx++);
                if (!lv.equals("null") && !lv.equals("None")) {
                    node.left = new TreeNode(Integer.parseInt(lv));
                    q.add(node.left);
                }
                if (idx >= tokens.size()) break;
                String rv = tokens.get(idx++);
                if (!rv.equals("null") && !rv.equals("None")) {
                    node.right = new TreeNode(Integer.parseInt(rv));
                    q.add(node.right);
                }
            }
            return root;
        }
    }
}
```
