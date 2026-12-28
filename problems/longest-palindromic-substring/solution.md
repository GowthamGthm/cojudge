## Approach
Expand around each character as a potential center, handling both odd-length (single center) and even-length (two adjacent centers) palindromes. Keep expanding outward while the characters match, updating the longest palindrome found.

## Complexity Analysis
- **Time Complexity:** O(n²)
- **Space Complexity:** O(1)

## Implementation
```python
class Solution:
    def longestPalindrome(self, s: str) -> str:
        res = ''
        for i in range(len(s)):
            for l, r in ((i, i), (i, i + 1)):
                while l >= 0 and r < len(s) and s[l] == s[r]:
                    if r - l + 1 > len(res):
                        res = s[l:r+1]
                    l -= 1
                    r += 1
        return res
```

## Java Solution

```java
class Solution {
    public String longestPalindrome(String s) {
        if (s == null || s.length() < 2) return s;
        int n = s.length(), start = 0, best = 1;
        int[] odd = new int[n], even = new int[n];
        for (int i = 0, l = 0, r = -1; i < n; i++) {
            int k = i > r ? 1 : Math.min(odd[l + r - i], r - i + 1);
            while (i - k >= 0 && i + k < n && s.charAt(i - k) == s.charAt(i + k)) k++;
            odd[i] = k;
            if (2 * k - 1 > best) { best = 2 * k - 1; start = i - k + 1; }
            if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
        }
        for (int i = 0, l = 0, r = -1; i < n; i++) {
            int k = i > r ? 0 : Math.min(even[l + r - i + 1], r - i + 1);
            while (i - k - 1 >= 0 && i + k < n && s.charAt(i - k - 1) == s.charAt(i + k)) k++;
            even[i] = k;
            if (2 * k > best) { best = 2 * k; start = i - k; }
            if (i + k - 1 > r) { l = i - k; r = i + k - 1; }
        }
        return s.substring(start, start + best);
    }
}
```

### Java approach and complexity

Manacher’s algorithm reuses mirrored palindrome radii inside the rightmost known palindrome. Time O(n), auxiliary space O(n). Center expansion uses O(1) auxiliary space with O(n²) worst-case time.
