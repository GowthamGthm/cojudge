## Approach

Process cars from the position closest to the target to the farthest. Track the
arrival time of the slowest fleet ahead; a car creates a new fleet only when
its arrival time is greater. Compare arrival-time fractions by cross
multiplication to avoid floating-point precision issues.

## Complexity Analysis

- **Time Complexity:** `O(n log n)` for sorting the cars by position.
- **Space Complexity:** `O(n)` for the sorted indices.

## Implementation

```python
from typing import List


class Solution:
    def carFleet(self, target: int, position: List[int], speed: List[int]) -> int:
        order = sorted(range(len(position)), key=position.__getitem__, reverse=True)
        fleets = 0
        fleet_distance = 0
        fleet_speed = 1
        for index in order:
            distance = target - position[index]
            if fleets == 0 or distance * fleet_speed > fleet_distance * speed[index]:
                fleets += 1
                fleet_distance = distance
                fleet_speed = speed[index]
        return fleets
```

## Java Solution

```java
import java.util.*;

class Solution {
    public int carFleet(int target, int[] position, int[] speed) {
        if (position == null || speed == null || position.length != speed.length) return 0;
        Integer[] order = new Integer[position.length];
        for (int i = 0; i < order.length; i++) order[i] = i;
        Arrays.sort(order, (a, b) -> Integer.compare(position[b], position[a]));

        int fleets = 0;
        long fleetDistance = 0;
        long fleetSpeed = 1;
        for (int index : order) {
            long distance = (long) target - position[index];
            if (fleets == 0 || distance * fleetSpeed > fleetDistance * speed[index]) {
                fleets++;
                fleetDistance = distance;
                fleetSpeed = speed[index];
            }
        }
        return fleets;
    }

}
```
