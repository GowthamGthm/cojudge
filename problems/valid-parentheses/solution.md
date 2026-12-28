## Approach

Use a stack to match brackets: push opening brackets onto the stack, and when a closing bracket appears, check that it matches the top of the stack.

## Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(n)

## Implementation

```python
class Solution:
    def isValid(self, s: str) -> bool:
        pairs = {')': '(', ']': '[', '}': '{'}
        stack = []
        for c in s:
            if c in pairs:
                if not stack or stack.pop() != pairs[c]:
                    return False
            else:
                stack.append(c)
        return not stack
```

## Java Solution

```java
import java.util.*;
class Solution {
    public boolean isValid(String s) {
        Map<Character, Character> pairs = new HashMap<>();
        pairs.put(')', '(');
        pairs.put(']', '[');
        pairs.put('}', '{');
        Deque<Character> st = new ArrayDeque<>();
        for (char c : s.toCharArray()) {
            if (pairs.containsValue(c)) st.push(c);
            else if (pairs.containsKey(c)) {
                if (st.isEmpty() || st.pop() != pairs.get(c)) return false;
            }
        }
        return st.isEmpty();
    }
    
}
```
