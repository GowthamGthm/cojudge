## Approach
Use a sliding window with a frequency map tracking character counts. Maintain the maximum frequency of any single character in the current window. The window is valid when `window_size - max_freq <= k`; if invalid, shrink from the left.

## Complexity Analysis
- **Time Complexity:** O(n)
- **Space Complexity:** O(1)

## Implementation
```python
class Solution:
    def characterReplacement(self, s: str, k: int) -> int:
        count = {}
        l = 0
        maxf = 0
        for r in range(len(s)):
            count[s[r]] = count.get(s[r], 0) + 1
            maxf = max(maxf, count[s[r]])
            if r - l + 1 - maxf > k:
                count[s[l]] -= 1
                l += 1
        return len(s) - l
```

## Java Solution

```java
import java.util.*;
class Solution {
    public int characterReplacement(String s, int k) {
        int[] cnt = new int[26];
        int left = 0, maxCnt = 0, best = 0;
        for (int right = 0; right < s.length(); right++) {
            int idx = s.charAt(right) - 'A';
            if (idx < 0 || idx >= 26) idx = Character.toUpperCase(s.charAt(right)) - 'A';
            cnt[idx]++;
            maxCnt = Math.max(maxCnt, cnt[idx]);
            while ((right - left + 1) - maxCnt > k) {
                int li = s.charAt(left) - 'A';
                if (li < 0 || li >= 26) li = Character.toUpperCase(s.charAt(left)) - 'A';
                cnt[li]--;
                left++;
            }
            best = Math.max(best, right - left + 1);
        }
        return best;
    }

}
```
