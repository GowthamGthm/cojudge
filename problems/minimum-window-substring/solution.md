## Approach

Use a sliding window with a character counter. Expand the right pointer while decrementing needed counts; when all characters are matched, shrink the left pointer while tracking the minimal valid window.

## Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(k) where k is the character set size

## Implementation

```python
from collections import Counter
class Solution:
    def minWindow(self, s: str, t: str) -> str:
        need = Counter(t)
        missing = len(t)
        l = 0
        res = ''
        for r, c in enumerate(s):
            if need[c] > 0:
                missing -= 1
            need[c] -= 1
            while missing == 0:
                if not res or r - l + 1 < len(res):
                    res = s[l:r+1]
                need[s[l]] += 1
                if need[s[l]] > 0:
                    missing += 1
                l += 1
        return res
```

## Java Solution

```java
import java.util.*;
class Solution {
    public String minWindow(String s, String t) {
        if (t.length() == 0 || s.length() < t.length()) return "";
        int[] need = new int[128];
        int required = 0;
        for (char c : t.toCharArray()) {
            if (need[c] == 0) required++;
            need[c]++;
        }
        int[] have = new int[128];
        int formed = 0;
        int l = 0, r = 0;
        int bestLen = Integer.MAX_VALUE, bestL = 0;
        while (r < s.length()) {
            char c = s.charAt(r);
            have[c]++;
            if (need[c] > 0 && have[c] == need[c]) formed++;
            while (l <= r && formed == required) {
                if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestL = l; }
                char cl = s.charAt(l);
                have[cl]--;
                if (need[cl] > 0 && have[cl] < need[cl]) formed--;
                l++;
            }
            r++;
        }
        return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestL, bestL + bestLen);
    }

}
```
