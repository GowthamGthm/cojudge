## Prefix sums

Let `p[0] = 0` and `p[i] = p[i-1] + a[i]`. Then

```
a[l] + ... + a[r] = p[r] - p[l-1]
```

Building `p` takes O(n), and each query then takes O(1), so the total is O(n + q). A naive loop per query is O(n·q) = 4·10^10 in the worst case, which is far too slow.

Two CP-specific pitfalls:

- **Overflow:** a sum can reach about 2·10^14, so use `long` / `long long` / `i64`.
- **I/O speed:** up to about 6·10^5 numbers. Use buffered readers and writers, e.g. `ios::sync_with_stdio(false)` in C++, `sys.stdin.readline` or `sys.stdin.buffer.read()` in Python, and `BufferedReader` with a `StringBuilder` in Java.

## Java Solution

```java
import java.io.*;
import java.util.*;

/** Reference solution (stdio problems use `public class Main`). */
public class Main {
    public static void main(String[] args) throws IOException {
        DataInputStream in = new DataInputStream(new BufferedInputStream(System.in, 1 << 16));
        int n = nextInt(in), q = nextInt(in);
        long[] p = new long[n + 1];
        for (int i = 1; i <= n; i++) p[i] = p[i - 1] + nextInt(in);
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < q; i++) {
            int l = nextInt(in), r = nextInt(in);
            sb.append(p[r] - p[l - 1]).append('\n');
        }
        System.out.print(sb);
    }

    private static int nextInt(DataInputStream in) throws IOException {
        int ret = 0, b = in.read();
        while (b != '-' && (b < '0' || b > '9')) b = in.read();
        boolean neg = b == '-';
        if (neg) b = in.read();
        while (b >= '0' && b <= '9') { ret = ret * 10 + (b - '0'); b = in.read(); }
        return neg ? -ret : ret;
    }
}
```
