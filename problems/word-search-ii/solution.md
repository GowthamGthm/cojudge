## Approach

Build a trie of all target words, then perform DFS from each cell on the board, pruning the search when the current path no longer matches any prefix in the trie.

## Complexity Analysis

- **Time Complexity:** O(m×n×4^L)
- **Space Complexity:** O(total characters in words)

## Implementation

```python
from typing import List
class TrieNode:
    def __init__(self):
        self.children = {}
        self.word = None
class Solution:
    def findWords(self, board: List[List[str]], words: List[str]) -> List[str]:
        root = TrieNode()
        for w in words:
            node = root
            for c in w:
                if c not in node.children:
                    node.children[c] = TrieNode()
                node = node.children[c]
            node.word = w
        m, n = len(board), len(board[0])
        res = set()
        def dfs(i, j, node):
            if i < 0 or i >= m or j < 0 or j >= n:
                return
            c = board[i][j]
            if c not in node.children:
                return
            node = node.children[c]
            if node.word:
                res.add(node.word)
            board[i][j] = '#'
            for di, dj in ((1,0),(-1,0),(0,1),(0,-1)):
                dfs(i + di, j + dj, node)
            board[i][j] = c
        for i in range(m):
            for j in range(n):
                dfs(i, j, root)
        return list(res)
```

## Java Solution

```java
import java.util.*;
class Solution {
    static class T {
        T[] next = new T[26];
        String word;
    }
    private T build(String[] words) {
        T root = new T();
        for (String w : words) {
            T cur = root;
            for (int i = 0; i < w.length(); i++) {
                int c = w.charAt(i) - 'a';
                if (cur.next[c] == null) cur.next[c] = new T();
                cur = cur.next[c];
            }
            cur.word = w;
        }
        return root;
    }
    public List<String> findWords(char[][] board, String[] words) {
        int m = board.length, n = board[0].length;
        boolean[][] vis = new boolean[m][n];
        Set<String> ans = new HashSet<>();
        T root = build(words);
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < n; j++) {
                dfs(board, i, j, root, vis, ans);
            }
        }
        return new ArrayList<>(ans);
    }
    private void dfs(char[][] b, int i, int j, T node, boolean[][] vis, Set<String> out) {
        if (i < 0 || j < 0 || i >= b.length || j >= b[0].length || vis[i][j]) return;
        char ch = b[i][j];
        int c = ch - 'a';
        if (c < 0 || c >= 26 || node.next[c] == null) return;
        node = node.next[c];
        if (node.word != null) out.add(node.word);
        vis[i][j] = true;
        dfs(b, i + 1, j, node, vis, out);
        dfs(b, i - 1, j, node, vis, out);
        dfs(b, i, j + 1, node, vis, out);
        dfs(b, i, j - 1, node, vis, out);
        vis[i][j] = false;
    }

}
```
