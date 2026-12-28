// Alternatives where the reference trades away time or auxiliary space.
export const optimized = {
  'regular-expression-matching': {
    code: `class Solution {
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
}`,
    note: 'Update one pattern-length DP row in place. Save the previous diagonal for literal and dot matches, and use the current row two positions back for skipping a starred pair. Time O(mn), auxiliary space O(n), where m is the string length and n is the pattern length.'
  },
  'longest-common-subsequence': {
    code: `class Solution {
    public int longestCommonSubsequence(String a, String b) {
        if (a.length() < b.length()) {
            String tmp = a;
            a = b;
            b = tmp;
        }
        int[] dp = new int[b.length() + 1];
        for (int i = 0; i < a.length(); i++) {
            int diagonal = 0;
            for (int j = 1; j <= b.length(); j++) {
                int above = dp[j];
                dp[j] = a.charAt(i) == b.charAt(j - 1)
                        ? diagonal + 1 : Math.max(dp[j], dp[j - 1]);
                diagonal = above;
            }
        }
        return dp[b.length()];
    }
}`,
    note: 'A single row stores the LCS lengths for the shorter string. Save the previous diagonal before updating each cell. Time O(mn), auxiliary space O(min(m, n)).'
  },
  'longest-palindromic-substring': {
    code: `class Solution {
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
}`,
    note: 'Manacher’s algorithm reuses mirrored palindrome radii inside the rightmost known palindrome. Time O(n), auxiliary space O(n). Center expansion uses O(1) auxiliary space with O(n²) worst-case time.'
  },
  'palindromic-substrings': {
    code: `class Solution {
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
}`,
    note: 'Manacher’s odd and even radii give the number of palindromes at each center. Sum the radii. Time O(n), auxiliary space O(n). Center expansion uses O(1) auxiliary space with O(n²) worst-case time.'
  }
};
