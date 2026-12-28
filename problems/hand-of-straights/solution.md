## Approach

Count every rank and visit distinct ranks in sorted order. If the smallest rank with remaining copies occurs `k` times, all `k` copies must begin groups because no smaller card remains to precede them. Consume `k` copies from that rank and each of the next `groupSize - 1` ranks; a missing count proves that no valid grouping exists.

## Complexity Analysis

- **Time Complexity:** O(n + u log u), where `u` is the number of distinct ranks.
- **Space Complexity:** O(u) for the rank counts and sorted distinct ranks.

## Implementation

```python
from collections import Counter
from typing import List


class Solution:
    def isNStraightHand(self, hand: List[int], groupSize: int) -> bool:
        if len(hand) % groupSize != 0:
            return False

        counts = Counter(hand)
        for first in sorted(counts):
            copies = counts[first]
            if copies == 0:
                continue
            for card in range(first, first + groupSize):
                if counts[card] < copies:
                    return False
                counts[card] -= copies
        return True
```

## Java Solution

```java
import java.util.*;

class Solution {
    public boolean isNStraightHand(int[] hand, int groupSize) {
        if (groupSize <= 0 || hand.length % groupSize != 0) return false;

        TreeMap<Integer, Integer> counts = new TreeMap<>();
        for (int card : hand) counts.merge(card, 1, Integer::sum);

        while (!counts.isEmpty()) {
            int first = counts.firstKey();
            int groupsStartingHere = counts.get(first);
            for (int offset = 0; offset < groupSize; offset++) {
                long rank = (long) first + offset;
                if (rank > Integer.MAX_VALUE) return false;
                int card = (int) rank;
                int available = counts.getOrDefault(card, 0);
                if (available < groupsStartingHere) return false;
                if (available == groupsStartingHere) counts.remove(card);
                else counts.put(card, available - groupsStartingHere);
            }
        }
        return true;
    }

}
```
