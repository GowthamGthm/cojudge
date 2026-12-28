## Approach

Track the minimum price seen so far and compute the maximum profit by checking each price as a potential sell point.

## Complexity Analysis

- **Time Complexity:** O(n)
- **Space Complexity:** O(1)

## Implementation

```python
from typing import List
class Solution:
    def maxProfit(self, prices: List[int]) -> int:
        min_price = float('inf')
        max_profit = 0
        for p in prices:
            if p < min_price:
                min_price = p
            elif p - min_price > max_profit:
                max_profit = p - min_price
        return max_profit
```

## Java Solution

```java
class Solution {
    public int maxProfit(int[] prices) {
        int n = prices.length;
        int minSoFar = prices[0];
        int ans = 0;
        for (int i = 1; i < n; i++) {
            ans = Math.max(ans, prices[i] - minSoFar);
            minSoFar = Math.min(minSoFar, prices[i]);
        }
        return ans;
    }
    
}
```
