## Approach

Keep indices of unresolved days in a stack whose temperatures are
non-increasing. When a warmer temperature appears, repeatedly pop colder days
and record the distance to the current day. Indices left in the stack have no
warmer future day and retain the initial value `0`.

## Complexity Analysis

- **Time Complexity:** `O(n)` because each index is pushed and popped at most once.
- **Space Complexity:** `O(n)`.

## Implementation

```python
from typing import List


class Solution:
    def dailyTemperatures(self, temperatures: List[int]) -> List[int]:
        answer = [0] * len(temperatures)
        stack: List[int] = []
        for day, temperature in enumerate(temperatures):
            while stack and temperature > temperatures[stack[-1]]:
                previous = stack.pop()
                answer[previous] = day - previous
            stack.append(day)
        return answer
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int[] dailyTemperatures(int[] temperatures) {
        if (temperatures == null) return new int[0];
        int[] answer = new int[temperatures.length];
        Deque<Integer> stack = new ArrayDeque<>();
        for (int day = 0; day < temperatures.length; day++) {
            while (!stack.isEmpty()
                    && temperatures[day] > temperatures[stack.peek()]) {
                int previous = stack.pop();
                answer[previous] = day - previous;
            }
            stack.push(day);
        }
        return answer;
    }

}
```
