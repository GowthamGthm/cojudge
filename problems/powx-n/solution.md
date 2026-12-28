## Approach

Parse the portable string base as a double and use exponentiation by squaring. For a negative exponent, invert the base and negate the exponent before repeatedly consuming one binary exponent bit. Format the final double with 17 significant digits so the returned string round-trips reliably through a double parser.

## Complexity Analysis

- **Time Complexity:** O(log |n|), because each iteration halves the exponent.
- **Space Complexity:** O(1), excluding the returned decimal string.

## Implementation

```python
class Solution:
    def myPow(self, x: str, n: int) -> str:
        base = float(x)
        exponent = n
        if exponent < 0:
            base = 1.0 / base
            exponent = -exponent

        result = 1.0
        while exponent > 0:
            if exponent % 2 == 1:
                result *= base
            base *= base
            exponent //= 2
        return format(result, ".17g")
```

## Java Solution

```java
import java.util.regex.Pattern;

class Solution {
    private static final double ABSOLUTE_TOLERANCE = 1e-320;
    private static final double RELATIVE_TOLERANCE = 1e-6;
    private static final Pattern DECIMAL = Pattern.compile(
        "[+-]?(?:(?:\\d+(?:\\.\\d*)?)|(?:\\.\\d+))(?:[eE][+-]?\\d+)?"
    );

    public String myPow(String x, int n) {
        double base = Double.parseDouble(x);
        long exponent = n;
        if (exponent < 0) {
            base = 1.0 / base;
            exponent = -exponent;
        }

        double result = 1.0;
        while (exponent > 0) {
            if ((exponent & 1L) != 0) result *= base;
            base *= base;
            exponent >>= 1;
        }
        return Double.toString(result);
    }

}
```
