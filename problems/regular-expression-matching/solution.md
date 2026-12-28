## Approach

Use dynamic programming where `dp[i][j]` records whether the first `i` characters of `s` match the first `j` characters of `p`. A literal or `.` extends `dp[i - 1][j - 1]`. For `x*`, either skip `x*` using `dp[i][j - 2]`, or consume one matching character and remain at the same pattern position using `dp[i - 1][j]`. Initialize the empty-string row for patterns that can reduce to empty.

## Complexity Analysis

- **Time Complexity:** O(m * n), where `m` and `n` are the string and pattern lengths.
- **Space Complexity:** O(m * n) for the dynamic programming table.

## Implementation

```python
class Solution:
    def isMatch(self, s: str, p: str) -> bool:
        m, n = len(s), len(p)
        dp = [[False] * (n + 1) for _ in range(m + 1)]
        dp[0][0] = True

        for j in range(2, n + 1):
            if p[j - 1] == "*":
                dp[0][j] = dp[0][j - 2]

        for i in range(1, m + 1):
            for j in range(1, n + 1):
                pattern = p[j - 1]
                if pattern == "." or pattern == s[i - 1]:
                    dp[i][j] = dp[i - 1][j - 1]
                elif pattern == "*":
                    dp[i][j] = dp[i][j - 2]
                    repeated = p[j - 2]
                    if repeated == "." or repeated == s[i - 1]:
                        dp[i][j] = dp[i][j] or dp[i - 1][j]
        return dp[m][n]
```

## Java Solution

```java
class Solution {
    public boolean isMatch(String s, String p) {
        int n = p.length();
        boolean[] dp = new boolean[n + 1];
        dp[0] = true;
        for (int j = 2; j <= n; j++) {
            if (p.charAt(j - 1) == '*') dp[j] = dp[j - 2];
        }
        for (int i = 0; i < s.length(); i++) {
            boolean diagonal = dp[0];
            dp[0] = false;
            for (int j = 1; j <= n; j++) {
                boolean above = dp[j];
                char c = p.charAt(j - 1);
                if (c == '*') {
                    char previous = p.charAt(j - 2);
                    dp[j] = dp[j - 2] || (above && (previous == '.' || previous == s.charAt(i)));
                } else {
                    dp[j] = diagonal && (c == '.' || c == s.charAt(i));
                }
                diagonal = above;
            }
        }
        return dp[n];
    }
}
```

### Java approach and complexity

Update one pattern-length DP row in place. Save the previous diagonal for literal and dot matches, and use the current row two positions back for skipping a starred pair. Time O(mn), auxiliary space O(n), where m is the string length and n is the pattern length.
