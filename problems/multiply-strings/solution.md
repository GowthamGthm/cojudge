## Approach

Apply grade-school multiplication directly to the input digits. Store each single-digit product and its carry in an array of length `len(num1) + len(num2)`, where digits at indices `i` and `j` contribute to positions `i + j` and `i + j + 1`. Convert the normalized digit array to a canonical string after removing leading zeroes.

## Complexity Analysis

- **Time Complexity:** O(m * n), where m and n are the two string lengths.
- **Space Complexity:** O(m + n) for the product digits and returned string.

## Implementation

```python
class Solution:
    def multiply(self, num1: str, num2: str) -> str:
        if num1 == "0" or num2 == "0":
            return "0"

        digits = [0] * (len(num1) + len(num2))
        for i in range(len(num1) - 1, -1, -1):
            for j in range(len(num2) - 1, -1, -1):
                position = i + j + 1
                value = int(num1[i]) * int(num2[j]) + digits[position]
                digits[position] = value % 10
                digits[position - 1] += value // 10

        return "".join(str(digit) for digit in digits).lstrip("0") or "0"
```

## Java Solution

```java
class Solution {
    public String multiply(String num1, String num2) {
        if (num1.equals("0") || num2.equals("0")) return "0";

        int[] digits = new int[num1.length() + num2.length()];
        for (int i = num1.length() - 1; i >= 0; i--) {
            int left = num1.charAt(i) - '0';
            for (int j = num2.length() - 1; j >= 0; j--) {
                int position = i + j + 1;
                int value = left * (num2.charAt(j) - '0') + digits[position];
                digits[position] = value % 10;
                digits[position - 1] += value / 10;
            }
        }

        StringBuilder result = new StringBuilder(digits.length);
        int index = digits[0] == 0 ? 1 : 0;
        while (index < digits.length) result.append(digits[index++]);
        return result.toString();
    }

}
```
