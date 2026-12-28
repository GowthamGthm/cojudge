## Approach

Let `counts[j]` be the number of ways the processed source prefix forms the first `j`
characters of `t`. Process target positions from right to left so one source character
cannot be reused. States that no longer have enough source characters remaining to
finish `t` are skipped.

## Complexity Analysis

- **Time Complexity:** O(n * m), where `n = len(s)` and `m = len(t)`.
- **Space Complexity:** O(m).

## Implementation

```python
class Solution:
    def numDistinct(self, s: str, t: str) -> int:
        source_length, target_length = len(s), len(t)
        if target_length > source_length:
            return 0

        counts = [0] * (target_length + 1)
        counts[0] = 1
        for i in range(1, source_length + 1):
            upper = min(i, target_length)
            lower = max(1, target_length - (source_length - i))
            for j in range(upper, lower - 1, -1):
                if s[i - 1] == t[j - 1]:
                    counts[j] += counts[j - 1]
        return counts[target_length]
```

## Java Solution

```java
class Solution {
    public int numDistinct(String s, String t) {
        if (t.length() > s.length()) return 0;

        long[] counts = new long[t.length() + 1];
        counts[0] = 1;
        for (int i = 0; i < s.length(); i++) {
            int last = Math.min(i + 1, t.length());
            for (int j = last; j >= 1; j--) {
                if (s.charAt(i) == t.charAt(j - 1)) {
                    counts[j] += counts[j - 1];
                }
            }
        }
        return (int) counts[t.length()];
    }

}
```
