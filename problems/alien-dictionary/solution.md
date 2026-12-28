## Approach

Build a directed graph containing every character in the input. For each adjacent pair of words, the first differing characters give an ordering constraint. Store each edge only once so that indegrees count distinct dependencies. If no characters differ and the first word is longer, the dictionary is invalid because a word cannot precede its own prefix.

Perform topological sort using Kahn's algorithm: repeatedly remove a character with zero indegree and release its outgoing dependencies. If not all characters are processed, the graph contains a cycle, so return `""`.

## Complexity Analysis

- **Time Complexity:** **O(N × L)**, where N = `words.length` and L is the maximum length of a word in `words`. Initializing the graph scans at most N × L characters. Each of the N − 1 adjacent-word comparisons examines at most L characters. The topological sort takes constant time relative to the input size because the input contains only 26 possible lowercase English letters and each directed edge is stored only once.
- **Auxiliary Space Complexity:** **O(1)**. The graph has at most 26 characters and 26² distinct directed edges. The indegrees, queue, and result each hold at most 26 characters. The prefix check does not create string slices.

## Implementation

```python
from collections import deque
from typing import List


class Solution:
    def alienOrder(self, words: List[str]) -> str:
        adj = {c: set() for w in words for c in w}
        indeg = {c: 0 for c in adj}
        for i in range(len(words) - 1):
            w1, w2 = words[i], words[i + 1]
            for j in range(min(len(w1), len(w2))):
                if w1[j] != w2[j]:
                    if w2[j] not in adj[w1[j]]:
                        adj[w1[j]].add(w2[j])
                        indeg[w2[j]] += 1
                    break
            else:
                if len(w1) > len(w2):
                    return ""

        q = deque(c for c in indeg if indeg[c] == 0)
        res = []
        while q:
            c = q.popleft()
            res.append(c)
            for nb in adj[c]:
                indeg[nb] -= 1
                if indeg[nb] == 0:
                    q.append(nb)
        return "".join(res) if len(res) == len(adj) else ""
```

## Java Solution

```java
import java.util.*;
class Solution {
    public String alienOrder(String[] words) {
        Map<Character, Set<Character>> g = new HashMap<>();
        int[] indeg = new int[26];
        Arrays.fill(indeg, -1); // -1 means not present
        for (String w : words) for (char ch : w.toCharArray()) if (indeg[ch-'a'] == -1) { indeg[ch-'a'] = 0; g.put(ch, new HashSet<>()); }
        for (int i = 0; i < words.length - 1; i++) {
            String a = words[i], b = words[i+1];
            int len = Math.min(a.length(), b.length());
            int j = 0;
            while (j < len && a.charAt(j) == b.charAt(j)) j++;
            if (j == len) {
                if (a.length() > b.length()) return ""; // invalid prefix
                continue;
            }
            char u = a.charAt(j), v = b.charAt(j);
            if (!g.get(u).contains(v)) {
                g.get(u).add(v);
                indeg[v-'a']++;
            }
        }
        Deque<Character> dq = new ArrayDeque<>();
        for (int i = 0; i < 26; i++) if (indeg[i] == 0) dq.add((char)('a'+i));
        StringBuilder sb = new StringBuilder();
        while (!dq.isEmpty()) {
            char u = dq.poll();
            sb.append(u);
            for (char v : g.getOrDefault(u, Collections.emptySet())) {
                indeg[v-'a']--;
                if (indeg[v-'a'] == 0) dq.add(v);
            }
        }
        // validate that all present chars were output
        int present = 0;
        for (int i = 0; i < 26; i++) if (indeg[i] != -1) present++;
        if (sb.length() != present) return ""; // cycle exists
        return sb.toString();
    }

}
```
