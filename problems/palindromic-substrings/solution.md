## Approach

Expand around each character (odd-length palindromes) and each gap between characters (even-length palindromes), counting all palindromic substrings found.

## Complexity Analysis

- **Time Complexity:** O(n²)
- **Space Complexity:** O(1)

## Implementation

```python
class Solution:
    def countSubstrings(self, s: str) -> int:
        n = len(s)
        cnt = 0
        for i in range(n):
            for l, r in ((i, i), (i, i + 1)):
                while l >= 0 and r < n and s[l] == s[r]:
                    cnt += 1
                    l -= 1
                    r += 1
        return cnt
```

## Java Solution

```java
class Solution {
    public int countSubstrings(String s) {
        int n = s.length(), count = 0;
        int[] odd = new int[n], even = new int[n];
        for (int i = 0, l = 0, r = -1; i < n; i++) {
            int k = i > r ? 1 : Math.min(odd[l + r - i], r - i + 1);
            while (i - k >= 0 && i + k < n && s.charAt(i - k) == s.charAt(i + k)) k++;
            odd[i] = k;
            count += k;
            if (i + k - 1 > r) { l = i - k + 1; r = i + k - 1; }
        }
        for (int i = 0, l = 0, r = -1; i < n; i++) {
            int k = i > r ? 0 : Math.min(even[l + r - i + 1], r - i + 1);
            while (i - k - 1 >= 0 && i + k < n && s.charAt(i - k - 1) == s.charAt(i + k)) k++;
            even[i] = k;
            count += k;
            if (i + k - 1 > r) { l = i - k; r = i + k - 1; }
        }
        return count;
    }
}
```

### Java approach and complexity

Manacher’s odd and even radii give the number of palindromes at each center. Sum the radii. Time O(n), auxiliary space O(n). Center expansion uses O(1) auxiliary space with O(n²) worst-case time.
