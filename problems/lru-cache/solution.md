## Approach

Use an `OrderedDict` as the cache. Its final entry is the most recently used key: successful reads and updates move their key to that end, while an insertion beyond capacity removes the first entry. Append results only for `get` operations, as required by the batch API.

## Complexity Analysis

- **Time Complexity:** O(q) expected for `q` operations, with O(1) expected work per operation.
- **Space Complexity:** O(c + g), where `c` is the capacity and `g` is the number of returned `get` results.

## Implementation

```python
from collections import OrderedDict
from typing import List

class Solution:
    def runLruCache(
        self, operations: List[str], args: List[List[int]]
    ) -> List[int]:
        capacity = args[0][0]
        cache = OrderedDict()
        results = []

        for operation, values in zip(operations[1:], args[1:]):
            if operation == "get":
                key = values[0]
                if key not in cache:
                    results.append(-1)
                else:
                    cache.move_to_end(key)
                    results.append(cache[key])
            else:
                key, value = values
                if key in cache:
                    cache.move_to_end(key)
                cache[key] = value
                if len(cache) > capacity:
                    cache.popitem(last=False)

        return results
```

## Java Solution

```java
import java.util.ArrayList;
import java.util.Iterator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.Arrays;

class Solution {
    public int[] runLruCache(String[] operations, int[][] args) {
        int capacity = args[0][0];
        LinkedHashMap<Integer, Integer> cache = new LinkedHashMap<>(16, 0.75f, true);
        List<Integer> results = new ArrayList<>();

        for (int i = 1; i < operations.length; i++) {
            if (operations[i].equals("get")) {
                Integer value = cache.get(args[i][0]);
                results.add(value == null ? -1 : value);
            } else if (operations[i].equals("put")) {
                cache.put(args[i][0], args[i][1]);
                if (cache.size() > capacity) {
                    Iterator<Map.Entry<Integer, Integer>> iterator = cache.entrySet().iterator();
                    iterator.next();
                    iterator.remove();
                }
            }
        }

        int[] output = new int[results.size()];
        for (int i = 0; i < results.size(); i++) output[i] = results.get(i);
        return output;
    }

}
```
