## Approach

A trie (prefix tree) where each node holds a map of child characters and a boolean end-of-word flag. Insert traverses character by character, creating nodes as needed. Search and startsWith traverse similarly, checking existence.

## Complexity Analysis

- **Time Complexity:** O(n) per operation, where n is the word length.
- **Space Complexity:** O(total number of characters inserted across all words).

## Implementation

```python
from typing import List
class Trie:
    def __init__(self):
        self.children = {}
        self.is_end = False
    def insert(self, word: str) -> None:
        node = self
        for c in word:
            if c not in node.children:
                node.children[c] = Trie()
            node = node.children[c]
        node.is_end = True
    def search(self, word: str) -> bool:
        node = self
        for c in word:
            if c not in node.children:
                return False
            node = node.children[c]
        return node.is_end
    def startsWith(self, prefix: str) -> bool:
        node = self
        for c in prefix:
            if c not in node.children:
                return False
            node = node.children[c]
        return True
class Solution:
    def solve(self, operations: List[str], values: List[str]) -> List[str]:
        result = []
        obj = None
        for i, op in enumerate(operations):
            if op == "Trie":
                obj = Trie()
                result.append("null")
            elif op == "insert":
                obj.insert(values[i])
                result.append("null")
            elif op == "search":
                result.append(str(obj.search(values[i])).lower())
            elif op == "startsWith":
                result.append(str(obj.startsWith(values[i])).lower())
        return result
```

## Java Solution

```java
import java.util.*;

class Solution {
    public List<String> solve(String[] operations, String[] values) {
        List<String> result = new ArrayList<>();
        Trie obj = null;
        for (int i = 0; i < operations.length; i++) {
            String op = operations[i];
            if (op.equals("Trie")) {
                obj = new Trie();
                result.add("null");
            } else if (op.equals("insert")) {
                obj.insert(values[i]);
                result.add("null");
            } else if (op.equals("search")) {
                result.add(String.valueOf(obj.search(values[i])));
            } else if (op.equals("startsWith")) {
                result.add(String.valueOf(obj.startsWith(values[i])));
            }
        }
        return result;
    }

    class Trie {
        private TrieNode root;

        public Trie() {
            root = new TrieNode();
        }

        public void insert(String word) {
            TrieNode node = root;
            for (char c : word.toCharArray()) {
                int idx = c - 'a';
                if (node.children[idx] == null) {
                    node.children[idx] = new TrieNode();
                }
                node = node.children[idx];
            }
            node.isEnd = true;
        }

        public boolean search(String word) {
            TrieNode node = root;
            for (char c : word.toCharArray()) {
                int idx = c - 'a';
                if (node.children[idx] == null) return false;
                node = node.children[idx];
            }
            return node.isEnd;
        }

        public boolean startsWith(String prefix) {
            TrieNode node = root;
            for (char c : prefix.toCharArray()) {
                int idx = c - 'a';
                if (node.children[idx] == null) return false;
                node = node.children[idx];
            }
            return true;
        }

        private class TrieNode {
            TrieNode[] children = new TrieNode[26];
            boolean isEnd = false;
        }
    }
}
```
