import type { CheatSection } from './cheatSheets';

// Examples are snippets. Variables such as nums, n and target represent problem inputs.
export const extraSections: Record<string, CheatSection[]> = {
    "java": [
        {
            "group": "Algorithms",
            "title": "Binary search",
            "code": "int pos = Arrays.binarySearch(a, target); // sorted array\nint[] prefix = new int[a.length + 1];\nfor (int i = 0; i < a.length; i++) prefix[i + 1] = prefix[i] + a[i];"
        },
        {
            "group": "Algorithms",
            "title": "Lower bound",
            "code": "int left = 0, right = a.length;\nwhile (left < right) {\n    int mid = left + (right - left) / 2;\n    if (a[mid] < target) left = mid + 1;\n    else right = mid;\n} // first index >= target, or length"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "long product = (long) a * b;\nint gcd = java.math.BigInteger.valueOf(a).gcd(java.math.BigInteger.valueOf(b)).intValue();\nint bits = Integer.bitCount(mask);\nboolean set = (mask & (1 << bit)) != 0;"
        },
        {
            "group": "Numbers and utilities",
            "title": "Common numeric helpers",
            "code": "Arrays.fill(dp, -1);\nint best = Math.min(a, b);\nint abs = Math.abs(x);\nint parsed = Integer.parseInt(\"123\");"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "TreeMap<Integer, Integer> ordered = new TreeMap<>();\nordered.put(4, 1);\nInteger ceiling = ordered.ceilingKey(3); // null if absent\nInteger floor = ordered.floorKey(5);"
        },
        {
            "group": "Data structures",
            "title": "Additional collections",
            "code": "int[][] directions = {{1,0},{-1,0},{0,1},{0,-1}};\nboolean[][] visited = new boolean[rows][cols];\nList<List<Integer>> graph = new ArrayList<>();\nfor (int i = 0; i < n; i++) graph.add(new ArrayList<>());"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "boolean same = s.equals(t);\nString lower = s.toLowerCase(Locale.ROOT);\nint index = s.indexOf('a');\nString[] parts = s.split(\"\\\\s+\");\nboolean digit = Character.isDigit(c);"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "Deque<Integer> q = new ArrayDeque<>();\nboolean[] seen = new boolean[n];\nq.offer(start); seen[start] = true;\nwhile (!q.isEmpty()) {\n    int u = q.poll();\n    for (int v : graph.get(u)) if (!seen[v]) {\n        seen[v] = true; q.offer(v);\n    }\n}"
        }
    ],
    "cpp": [
        {
            "group": "Algorithms",
            "title": "Binary search",
            "code": "#include <algorithm>\nauto it = std::lower_bound(a.begin(), a.end(), target);\nint index = int(it - a.begin());\nbool found = std::binary_search(a.begin(), a.end(), target);"
        },
        {
            "group": "Algorithms",
            "title": "Prefix sums",
            "code": "#include <numeric>\nstd::vector<long long> prefix(a.size() + 1);\nstd::partial_sum(a.begin(), a.end(), prefix.begin() + 1);\nlong long sum = std::accumulate(a.begin(), a.end(), 0LL);"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "#include <climits>\nlong long product = 1LL * a * b;\nint lowest = mask & -mask;\nint bit = (mask >> k) & 1;\nint inf = INT_MAX;"
        },
        {
            "group": "Numbers and utilities",
            "title": "Common numeric helpers",
            "code": "#include <utility>\nstd::pair<int, int> p = {2, 3};\nauto [x, y] = p; // C++17\nstd::swap(x, y);"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "#include <map>\nstd::map<int, int> ordered;\nordered[4]++;\nauto it = ordered.lower_bound(3);\nif (it != ordered.end()) { int key = it->first; }"
        },
        {
            "group": "Data structures",
            "title": "Additional collections",
            "code": "std::vector<std::vector<int>> graph(n);\ngraph[u].push_back(v);\nstd::vector<bool> visited(n, false);\nint dirs[4][2] = {{1,0},{-1,0},{0,1},{0,-1}};"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "std::string s = \"hello\";\nstd::reverse(s.begin(), s.end());\nauto pos = s.find('e');\nif (pos != std::string::npos) { auto sub = s.substr(pos, 2); }"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "std::queue<int> q;\nstd::vector<bool> seen(n, false);\nq.push(start); seen[start] = true;\nwhile (!q.empty()) {\n    int u = q.front(); q.pop();\n    for (int v : graph[u]) if (!seen[v]) {\n        seen[v] = true; q.push(v);\n    }\n}"
        }
    ],
    "python": [
        {
            "group": "Algorithms",
            "title": "Binary search and prefix sums",
            "code": "from bisect import bisect_left, bisect_right\nleft = bisect_left(a, target)  # sorted list\nright = bisect_right(a, target)\nfrom itertools import accumulate\nprefix = [0, *accumulate(a)]"
        },
        {
            "group": "Algorithms",
            "title": "Memoization",
            "code": "from functools import lru_cache\n@lru_cache(None)\ndef ways(n):\n    if n <= 1:\n        return 1\n    return ways(n - 1) + ways(n - 2)"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "from math import gcd, isqrt, inf\nfrom functools import reduce\ncommon = gcd(a, b)\nroot = isqrt(n)\nlow_bit = mask & -mask\ncount = mask.bit_count()"
        },
        {
            "group": "Numbers and utilities",
            "title": "Common numeric helpers",
            "code": "from itertools import combinations, permutations\npairs = combinations(nums, 2)\norders = permutations(nums)  # lazy; can be very large"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "from collections import defaultdict, Counter\ngraph = defaultdict(list)\ngraph[u].append(v)\ncounts = Counter(nums)\nmost = counts.most_common(1)"
        },
        {
            "group": "Data structures",
            "title": "Additional collections",
            "code": "from heapq import heappush, heappop, heapify\nheap = [(5, \"a\"), (2, \"b\")]\nheapify(heap)\npriority, item = heappop(heap)\nheappush(heap, (3, \"c\"))"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "s = \"hello world\"\nwords = s.split()\nreversed_s = s[::-1]\nposition = s.find(\"world\")\nis_digit = s[0].isdigit()\nclean = s.strip().lower()"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "from collections import deque\nq = deque([start])\nseen = {start}\nwhile q:\n    u = q.popleft()\n    for v in graph[u]:\n        if v not in seen:\n            seen.add(v)\n            q.append(v)"
        }
    ],
    "typescript": [
        {
            "group": "Algorithms",
            "title": "Binary search",
            "code": "function lowerBound(a: number[], target: number): number {\n    let l = 0, r = a.length;\n    while (l < r) {\n        const m = l + Math.floor((r - l) / 2);\n        if (a[m] < target) l = m + 1; else r = m;\n    }\n    return l;\n}"
        },
        {
            "group": "Algorithms",
            "title": "Prefix sums",
            "code": "const prefix: number[] = [0];\nfor (const x of nums) prefix.push(prefix[prefix.length - 1] + x);\nconst sum = prefix[right] - prefix[left]; // [left, right)"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "const n = Number.parseInt(\"42\", 10);\nconst root = Math.floor(Math.sqrt(n));\nconst lowBit = mask & -mask; // bitwise operations use 32-bit integers\nconst large: bigint = 9007199254740993n; // ES2020"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "const graph: number[][] = Array.from({ length: n }, () => []);\ngraph[u].push(v);\nconst seen = new Set<number>();\nconst freq = new Map<number, number>();\nfreq.set(v, (freq.get(v) ?? 0) + 1);"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "const chars = Array.from(s); // Unicode code points\nconst reversed = chars.slice().reverse().join(\"\");\nconst position = s.indexOf(\"abc\");\nconst clean = s.trim().toLowerCase();"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "const queue = [start];\nconst seen = new Set<number>([start]);\nfor (let head = 0; head < queue.length; head++) {\n    const u = queue[head];\n    for (const v of graph[u]) if (!seen.has(v)) {\n        seen.add(v); queue.push(v);\n    }\n}"
        }
    ],
    "javascript": [
        {
            "group": "Algorithms",
            "title": "Binary search",
            "code": "function lowerBound(a, target) {\n    let l = 0, r = a.length;\n    while (l < r) {\n        const m = l + Math.floor((r - l) / 2);\n        if (a[m] < target) l = m + 1; else r = m;\n    }\n    return l;\n}"
        },
        {
            "group": "Algorithms",
            "title": "Prefix sums",
            "code": "const prefix = [0];\nfor (const x of nums) prefix.push(prefix[prefix.length - 1] + x);\nconst sum = prefix[right] - prefix[left]; // [left, right)"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "const n = Number.parseInt(\"42\", 10);\nconst root = Math.floor(Math.sqrt(n));\nconst lowBit = mask & -mask; // bitwise operations use 32-bit integers\nconst large = 9007199254740993n;"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "const graph = Array.from({ length: n }, () => []);\ngraph[u].push(v);\nconst seen = new Set();\nconst freq = new Map();\nfreq.set(v, (freq.get(v) ?? 0) + 1);"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "const chars = Array.from(s); // Unicode code points\nconst reversed = chars.slice().reverse().join(\"\");\nconst position = s.indexOf(\"abc\");\nconst clean = s.trim().toLowerCase();"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "const queue = [start];\nconst seen = new Set([start]);\nfor (let head = 0; head < queue.length; head++) {\n    const u = queue[head];\n    for (const v of graph[u]) if (!seen.has(v)) {\n        seen.add(v); queue.push(v);\n    }\n}"
        }
    ],
    "php": [
        {
            "group": "Algorithms",
            "title": "Binary search",
            "code": "function lowerBound(array $a, int $target): int {\n    $l = 0; $r = count($a);\n    while ($l < $r) {\n        $m = $l + intdiv($r - $l, 2);\n        if ($a[$m] < $target) $l = $m + 1; else $r = $m;\n    }\n    return $l;\n}"
        },
        {
            "group": "Algorithms",
            "title": "Prefix sums",
            "code": "$prefix = [0];\nforeach ($nums as $x) $prefix[] = $prefix[count($prefix) - 1] + $x;\n$sum = $prefix[$right] - $prefix[$left]; // [left, right)"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "$lowBit = $mask & -$mask;\n$bit = ($mask >> $k) & 1;\n$quotient = intdiv($a, $b);\n$valid = filter_var(\"42\", FILTER_VALIDATE_INT);"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "$graph = array_fill(0, $n, []);\n$graph[$u][] = $v;\n$counts = array_count_values($nums);\nksort($counts);"
        },
        {
            "group": "Data structures",
            "title": "Additional collections",
            "code": "$heap = new SplMinHeap();\n$heap->insert(5);\n$heap->insert(2);\n$smallest = $heap->extract();\n// SplPriorityQueue extracts highest priority first"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "$position = strpos($s, \"abc\");\nif ($position !== false) $part = substr($s, $position, 3);\n$clean = strtolower(trim($s));\n$chars = str_split($s); // bytes; use mb_* for Unicode"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "$queue = new SplQueue();\n$queue->enqueue($start);\n$seen = [$start => true];\nwhile (!$queue->isEmpty()) {\n    $u = $queue->dequeue();\n    foreach ($graph[$u] as $v) if (!isset($seen[$v])) {\n        $seen[$v] = true; $queue->enqueue($v);\n    }\n}"
        }
    ],
    "csharp": [
        {
            "group": "Algorithms",
            "title": "Binary search",
            "code": "int LowerBound(int[] a, int target) {\n    int l = 0, r = a.Length;\n    while (l < r) {\n        int m = l + (r - l) / 2;\n        if (a[m] < target) l = m + 1; else r = m;\n    }\n    return l;\n}"
        },
        {
            "group": "Algorithms",
            "title": "Prefix sums",
            "code": "long[] prefix = new long[nums.Length + 1];\nfor (int i = 0; i < nums.Length; i++) prefix[i + 1] = prefix[i] + nums[i];\nlong sum = prefix[right] - prefix[left]; // [left, right)"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "long product = (long)a * b;\nint lowBit = mask & -mask;\nint count = System.Numerics.BitOperations.PopCount((uint)mask);\nint.TryParse(\"42\", out int parsed);"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "var ordered = new SortedDictionary<int, int>();\nordered[4] = 1;\nvar graph = new List<int>[n];\nfor (int i = 0; i < n; i++) graph[i] = new List<int>();\ngraph[u].Add(v);"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "bool same = string.Equals(s, t, StringComparison.Ordinal);\nint pos = s.IndexOf(\"abc\", StringComparison.Ordinal);\nstring clean = s.Trim().ToLowerInvariant();\nstring joined = string.Join(\",\", s.Split(' '));"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "var queue = new Queue<int>();\nvar seen = new HashSet<int> { start };\nqueue.Enqueue(start);\nwhile (queue.Count > 0) {\n    int u = queue.Dequeue();\n    foreach (int v in graph[u]) if (seen.Add(v)) queue.Enqueue(v);\n}"
        }
    ],
    "rust": [
        {
            "group": "Algorithms",
            "title": "Binary search and prefix sums",
            "code": "let i = a.partition_point(|&x| x < target); // sorted slice\nlet found = a.binary_search(&target); // Result<usize, usize>\nlet mut prefix = vec![0i64; nums.len() + 1];\nfor (i, &x) in nums.iter().enumerate() { prefix[i + 1] = prefix[i] + x as i64; }"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "let product = a as i64 * b as i64;\nlet bits = mask.count_ones();\nlet low_bit = mask & mask.wrapping_neg(); // unsigned mask\nlet parsed = \"42\".parse::<i32>(); // Result"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "use std::collections::BTreeMap;\nlet mut ordered = BTreeMap::new();\nordered.insert(4, 1);\nlet ceiling = ordered.range(3..).next();"
        },
        {
            "group": "Data structures",
            "title": "Additional collections",
            "code": "let mut graph = vec![Vec::new(); n];\ngraph[u].push(v);\nlet mut visited = vec![false; n];\nlet dirs = [(1,0),(-1,0),(0,1),(0,-1)];"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "let chars: Vec<char> = s.chars().collect();\nlet reversed: String = s.chars().rev().collect();\nlet pos = s.find(\"abc\"); // byte index\nlet words: Vec<&str> = s.split_whitespace().collect();"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "use std::collections::VecDeque;\nlet mut q = VecDeque::from([start]);\nlet mut seen = vec![false; n];\nseen[start] = true;\nwhile let Some(u) = q.pop_front() {\n    for &v in &graph[u] {\n        if !seen[v] { seen[v] = true; q.push_back(v); }\n    }\n}"
        }
    ],
    "go": [
        {
            "group": "Algorithms",
            "title": "Binary search",
            "code": "import \"sort\"\ni := sort.Search(len(a), func(i int) bool { return a[i] >= target })\nfound := i < len(a) && a[i] == target"
        },
        {
            "group": "Algorithms",
            "title": "Prefix sums",
            "code": "prefix := make([]int64, len(nums)+1)\nfor i, x := range nums { prefix[i+1] = prefix[i] + int64(x) }\nsum := prefix[right] - prefix[left] // [left, right)"
        },
        {
            "group": "Numbers and utilities",
            "title": "Numeric operations and bit masks",
            "code": "import \"math/bits\"\nproduct := int64(a) * int64(b)\ncount := bits.OnesCount(uint(mask))\nlowBit := mask & -mask // use signed integer or unsigned wraparound"
        },
        {
            "group": "Data structures",
            "title": "Graphs and ordered collections",
            "code": "graph := make([][]int, n)\ngraph[u] = append(graph[u], v)\nvisited := make([]bool, n)\ndirs := [][2]int{{1,0},{-1,0},{0,1},{0,-1}}"
        },
        {
            "group": "Data structures",
            "title": "Additional collections",
            "code": "import \"container/heap\"\n// Implement heap.Interface on an integer slice for a min-heap.\nvar _ heap.Interface = (*IntHeap)(nil)\ntype IntHeap []int\nfunc (h IntHeap) Len() int { return len(h) }\nfunc (h IntHeap) Less(i, j int) bool { return h[i] < h[j] }\nfunc (h IntHeap) Swap(i, j int) { h[i], h[j] = h[j], h[i] }\nfunc (h *IntHeap) Push(x any) { *h = append(*h, x.(int)) }\nfunc (h *IntHeap) Pop() any {\n    old := *h; x := old[len(old)-1]; *h = old[:len(old)-1]; return x\n}"
        },
        {
            "group": "Strings",
            "title": "Strings",
            "code": "import \"strings\"\nwords := strings.Fields(s)\njoined := strings.Join(words, \",\")\npos := strings.Index(s, \"abc\")\nchars := []rune(s) // Unicode code points\nclean := strings.ToLower(strings.TrimSpace(s))"
        },
        {
            "group": "Algorithms",
            "title": "Breadth-first search",
            "code": "queue := []int{start}\nseen := make([]bool, n)\nseen[start] = true\nfor head := 0; head < len(queue); head++ {\n    u := queue[head]\n    for _, v := range graph[u] {\n        if !seen[v] { seen[v] = true; queue = append(queue, v) }\n    }\n}"
        }
    ]
};
