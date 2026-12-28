## Approach

Use a hash set to track seen elements; if any element is encountered twice, return true.

## Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(n)

## Implementation

```python
from typing import List
class Solution:
    def containsDuplicate(self, nums: List[int]) -> bool:
        seen = set()
        for n in nums:
            if n in seen:
                return True
            seen.add(n)
        return False
```

## Java Solution

```java
import java.util.Set;
import java.util.HashSet;
class Solution {
    public boolean containsDuplicate(int[] nums) {
        int n = nums.length;
        Set<Integer> s = new HashSet<>();
        for (int x : nums) {
            if (s.contains(x)) return true;
            s.add(x);
        }
        return false;
    }
    
}
```
