import { extraSections } from './cheatSheetExtras';
import { patternSections } from './cheatSheetPatterns';

export type CheatSection = { title: string; code: string; group?: string };
export type CheatSheet = { label: string; sections: CheatSection[] };

export const cheatSheets: Record<string, CheatSheet> = {
    javascript: { label: 'JavaScript', sections: [
        { title: 'Variables and conditions', code: `let n = 5;
const s = "hello";
let found = false;
if (n > 0) { } else if (n === 0) { } else { }` },
        { title: 'Loops and functions', code: `for (let i = 0; i < n; i++) { }
for (const x of nums) { }
while (n > 0) { n--; }
function add(a, b) { return a + b; }` },
        { title: 'Arrays and sorting', code: `const a = [3, 1, 2];
a.push(4);
a.sort((x, y) => x - y);
const copy = [...a];
const grid = Array.from({ length: 3 }, () => Array(4).fill(0));` },
        { title: 'Maps and sets', code: `const freq = new Map();
freq.set(x, (freq.get(x) ?? 0) + 1);
const seen = new Set();
seen.add(x);
const exists = seen.has(x);
for (const [key, value] of freq) { }` },
        { title: 'Stack and queue', code: `const stack = [];
stack.push(1);
const top = stack.pop();
const queue = [1, 2, 3];
let head = 0;
const front = queue[head++];` },
        { title: 'String slicing and splitting', code: `const part = s.slice(0, 2);
const words = s.split(" ");
const joined = words.join(",");
const chars = Array.from(s);
console.log(s.length);` }
    ] },
    java: { label: 'Java', sections: [
        { title: 'Class and exceptions', code: `class Solution {
    public int solve(int n) {
        if (n < 0) throw new IllegalArgumentException("negative");
        return n;
    }
}
try { int n = Integer.parseInt(s); }
catch (NumberFormatException e) { }` },
        { title: 'Variables and conditions', code: `int n = 5;
long total = 0L;
boolean found = false;
String s = "hello";
if (n > 0) { } else if (n == 0) { } else { }` },
        { title: 'Loops', code: `for (int i = 0; i < n; i++) { }
for (int x : nums) { }
while (n > 0) { n--; }` },
        { title: 'Functions and arrays', code: `int add(int a, int b) { return a + b; }
int[] a = new int[5];
int[] b = {3, 1, 2};
Arrays.sort(b);
int[][] grid = new int[3][4];` },
        { title: 'Lists, sets and maps', code: `import java.util.*;
List<Integer> list = new ArrayList<>();
list.add(3);
int first = list.get(0);
Set<Integer> seen = new HashSet<>();
Map<Integer, Integer> freq = new HashMap<>();
freq.put(x, freq.getOrDefault(x, 0) + 1);
for (var entry : freq.entrySet()) { int key = entry.getKey(); }` },
        { title: 'Stack, queue and heap', code: `Deque<Integer> stack = new ArrayDeque<>();
stack.push(1);
int top = stack.pop();
Queue<Integer> queue = new ArrayDeque<>();
queue.offer(1);
int front = queue.poll();
PriorityQueue<Integer> min = new PriorityQueue<>();
PriorityQueue<Integer> max = new PriorityQueue<>(Comparator.reverseOrder());` },
        { title: 'Strings and sorting', code: `int len = s.length();
char c = s.charAt(0);
String part = s.substring(0, 2);
StringBuilder out = new StringBuilder();
out.append(c);
char[] chars = s.toCharArray();
Arrays.sort(chars);
list.sort(Comparator.reverseOrder());` },
        { title: 'Input and output', code: `import java.io.*;
BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
String line = br.readLine();
int n = Integer.parseInt(line.trim());
System.out.println(n);` }
    ] },
    cpp: { label: 'C++', sections: [
        { title: 'Class and exceptions', code: `#include <stdexcept>
class Solution {
public:
    int solve(int n) {
        if (n < 0) throw std::invalid_argument("negative");
        return n;
    }
};

try { } catch (const std::exception& e) { }` },
        { title: 'Variables and conditions', code: `int n = 5;
long long total = 0;
bool found = false;
std::string s = "hello";
if (n > 0) { } else if (n == 0) { } else { }` },
        { title: 'Loops and functions', code: `for (int i = 0; i < n; ++i) { }
for (int x : nums) { }
while (n > 0) { --n; }
int add(int a, int b) { return a + b; }` },
        { title: 'Vectors and sorting', code: `#include <vector>
#include <algorithm>
std::vector<int> a = {3, 1, 2};
a.push_back(4);
int first = a[0];
std::sort(a.begin(), a.end());
std::vector<std::vector<int>> grid(3, std::vector<int>(4));` },
        { title: 'Maps and sets', code: `#include <unordered_map>
#include <unordered_set>
std::unordered_map<int, int> freq;
freq[x]++;
std::unordered_set<int> seen;
seen.insert(x);
bool exists = seen.count(x) > 0;
for (const auto& [key, value] : freq) { } // C++17` },
        { title: 'Stack, queue and heap', code: `#include <stack>
#include <queue>
std::stack<int> st;
st.push(1); int top = st.top(); st.pop();
std::queue<int> q;
q.push(1); int front = q.front(); q.pop();
std::priority_queue<int> maxHeap;
std::priority_queue<int, std::vector<int>, std::greater<int>> minHeap;` },
        { title: 'Strings and I/O', code: `#include <iostream>
#include <string>
std::string s;
std::getline(std::cin, s);
std::string part = s.substr(0, 2);
std::cout << s.size() << "\\n";` }
    ] },
    python: { label: 'Python', sections: [
        { title: 'Class and exceptions', code: `class Solution:
    def solve(self, n: int) -> int:
        if n < 0:
            raise ValueError("negative")
        return n
try:
    n = int(s)
except ValueError:
    n = 0` },
        { title: 'Variables and conditions', code: `n = 5
total = 0
found = False
s = "hello"
if n > 0:
    pass
elif n == 0:
    pass
else:
    pass` },
        { title: 'Loops and functions', code: `for i in range(n):
    pass
for i, x in enumerate(nums):
    pass
while n > 0:
    n -= 1
def add(a, b):
    return a + b` },
        { title: 'Lists and comprehensions', code: `a = [3, 1, 2]
a.append(4)
a.sort()
b = sorted(a, reverse=True)
squares = [x * x for x in a]
grid = [[0] * 4 for _ in range(3)]
part = a[1:3]` },
        { title: 'Dictionaries and sets', code: `freq = {}
freq[x] = freq.get(x, 0) + 1
seen = set()
seen.add(x)
exists = x in seen
for key, value in freq.items():
    pass
from collections import Counter, defaultdict
counts = Counter(nums)` },
        { title: 'Stack, queue and heap', code: `stack = []
stack.append(1)
top = stack.pop()
from collections import deque
queue = deque()
queue.append(1)
front = queue.popleft()
import heapq
heap = []
heapq.heappush(heap, 3)
smallest = heapq.heappop(heap)` },
        { title: 'Strings and I/O', code: `s = input().strip()
parts = s.split()
part = s[0:2]
joined = ",".join(parts)
nums = list(map(int, input().split()))
print(len(s))` }
    ] },
    typescript: { label: 'TypeScript', sections: [
        { title: 'Class and exceptions', code: `class Solution {
    solve(n: number): number {
        if (n < 0) throw new Error("negative");
        return n;
    }
}
try { JSON.parse(s); } catch (error) { }` },
        { title: 'Variables and conditions', code: `let n: number = 5;
const s: string = "hello";
let found: boolean = false;
if (n > 0) { } else if (n === 0) { } else { }` },
        { title: 'Loops and functions', code: `for (let i = 0; i < n; i++) { }
for (const x of nums) { }
while (n > 0) { n--; }
function add(a: number, b: number): number { return a + b; }` },
        { title: 'Arrays and sorting', code: `const a: number[] = [3, 1, 2];
a.push(4);
a.sort((x, y) => x - y);
const copy = [...a];
const grid = Array.from({ length: 3 }, () => Array<number>(4).fill(0));
const squares = a.map(x => x * x);` },
        { title: 'Maps and sets', code: `const freq = new Map<number, number>();
freq.set(x, (freq.get(x) ?? 0) + 1);
const seen = new Set<number>();
seen.add(x);
const exists = seen.has(x);
for (const [key, value] of freq) { }` },
        { title: 'Stack and queue', code: `const stack: number[] = [];
stack.push(1);
const top = stack.pop();
const queue: number[] = [1, 2, 3];
let head = 0;
const front = queue[head++];` },
        { title: 'Strings and types', code: `const part = s.slice(0, 2);
const words = s.split(" ");
const joined = words.join(",");
interface Node { value: number; next: Node | null; }
const doubled = Number(s) * 2;` }
    ] },
    php: { label: 'PHP', sections: [
        { title: 'Class and exceptions', code: `class Solution {
    public function solve(int $n): int {
        if ($n < 0) throw new InvalidArgumentException("negative");
        return $n;
    }
}
try { } catch (Throwable $e) { $message = $e->getMessage(); }` },
        { title: 'Variables and conditions', code: `$n = 5;
$total = 0;
$found = false;
$s = "hello";
if ($n > 0) { } elseif ($n === 0) { } else { }` },
        { title: 'Loops and functions', code: `for ($i = 0; $i < $n; $i++) { }
foreach ($nums as $i => $x) { }
while ($n > 0) { $n--; }
function add(int $a, int $b): int { return $a + $b; }` },
        { title: 'Arrays and sorting', code: `$a = [3, 1, 2];
$a[] = 4;
sort($a); // reindexes
rsort($a);
$grid = array_fill(0, 3, array_fill(0, 4, 0));
$part = array_slice($a, 0, 2);` },
        { title: 'Associative arrays and sets', code: `$freq = [];
$freq[$x] = ($freq[$x] ?? 0) + 1;
$seen = [];
$seen[$x] = true;
$exists = isset($seen[$x]);
foreach ($freq as $key => $value) { }` },
        { title: 'Stack, queue and heap', code: `$stack = [];
$stack[] = 1;
$top = array_pop($stack);
$queue = new SplQueue();
$queue->enqueue(1);
$front = $queue->dequeue();
$heap = new SplMinHeap();
$heap->insert(3);
$smallest = $heap->extract();` },
        { title: 'Strings and I/O', code: `$len = strlen($s);
$part = substr($s, 0, 2);
$words = explode(" ", $s);
$joined = implode(",", $words);
$line = trim(fgets(STDIN));
echo $line . PHP_EOL;` }
    ] },
    csharp: { label: 'C#', sections: [
        { title: 'Class and exceptions', code: `class Solution {
    public int Solve(int n) {
        if (n < 0) throw new ArgumentException("negative");
        return n;
    }
}
try { int n = int.Parse(s); } catch (FormatException e) { }` },
        { title: 'Variables and conditions', code: `int n = 5;
long total = 0;
bool found = false;
string s = "hello";
if (n > 0) { } else if (n == 0) { } else { }` },
        { title: 'Loops and functions', code: `for (int i = 0; i < n; i++) { }
foreach (int x in nums) { }
while (n > 0) { n--; }
int Add(int a, int b) => a + b;` },
        { title: 'Arrays and lists', code: `using System;
using System.Collections.Generic;
int[] a = { 3, 1, 2 };
Array.Sort(a);
var list = new List<int>(a);
list.Add(4);
list.Sort();
int[,] grid = new int[3, 4];` },
        { title: 'Dictionaries and sets', code: `var freq = new Dictionary<int, int>();
freq[x] = freq.TryGetValue(x, out int count) ? count + 1 : 1;
var seen = new HashSet<int>();
seen.Add(x);
bool exists = seen.Contains(x);
foreach (var pair in freq) { int key = pair.Key; }` },
        { title: 'Stack, queue and heap', code: `var stack = new Stack<int>();
stack.Push(1);
int top = stack.Pop();
var queue = new Queue<int>();
queue.Enqueue(1);
int front = queue.Dequeue();
var heap = new PriorityQueue<int, int>();
heap.Enqueue(3, 3);
int smallest = heap.Dequeue(); // .NET 6+` },
        { title: 'Strings and I/O', code: `int len = s.Length;
char c = s[0];
string part = s.Substring(0, 2);
string[] words = s.Split(' ');
var output = new System.Text.StringBuilder();
string? line = Console.ReadLine();
Console.WriteLine(line);` }
    ] },
    rust: { label: 'Rust', sections: [
        { title: 'Structs and results', code: `struct Solution;
impl Solution {
    fn solve(n: i32) -> Result<i32, &'static str> {
        if n < 0 { return Err("negative"); }
        Ok(n)
    }
}
match Solution::solve(5) {
    Ok(value) => println!("{}", value),
    Err(message) => eprintln!("{}", message),
}` },
        { title: 'Variables and conditions', code: `let mut n: i32 = 5;
let total: i64 = 0;
let found = false;
let s = "hello";
if n > 0 { } else if n == 0 { } else { }` },
        { title: 'Loops and functions', code: `for i in 0..n { }
for &x in &nums { }
while n > 0 { n -= 1; }
fn add(a: i32, b: i32) -> i32 { a + b }` },
        { title: 'Vectors and sorting', code: `let mut a = vec![3, 1, 2];
a.push(4);
a.sort();
a.sort_unstable_by(|x, y| y.cmp(x));
let grid = vec![vec![0; 4]; 3];
let part = &a[0..2];` },
        { title: 'Maps and sets', code: `use std::collections::{HashMap, HashSet};
let mut freq = HashMap::new();
*freq.entry(x).or_insert(0) += 1;
let mut seen = HashSet::new();
seen.insert(x);
let exists = seen.contains(&x);
for (key, value) in &freq { }` },
        { title: 'Stack, queue and heap', code: `use std::collections::{VecDeque, BinaryHeap};
use std::cmp::Reverse;
let mut stack = Vec::new();
stack.push(1);
let top = stack.pop();
let mut queue = VecDeque::new();
queue.push_back(1);
let front = queue.pop_front();
let mut min_heap: BinaryHeap<Reverse<i32>> = BinaryHeap::new();
min_heap.push(Reverse(3));` },
        { title: 'Strings and I/O', code: `let mut text = String::from("hello");
text.push('!');
let words: Vec<&str> = text.split_whitespace().collect();
let chars: Vec<char> = text.chars().collect();
let mut line = String::new();
std::io::stdin().read_line(&mut line).unwrap();
println!("{}", line.trim());` }
    ] },
    go: { label: 'Go', sections: [
        { title: 'Structs and errors', code: `import "errors"
type Solution struct {}
func (Solution) Solve(n int) (int, error) {
    if n < 0 { return 0, errors.New("negative") }
    return n, nil
}
value, err := (Solution{}).Solve(5)
if err != nil { return }
_ = value` },
        { title: 'Variables and conditions', code: `n := 5
var total int64 = 0
found := false
s := "hello"
if n > 0 { } else if n == 0 { } else { }` },
        { title: 'Loops and functions', code: `for i := 0; i < n; i++ { }
for i, x := range nums { _, _ = i, x }
for n > 0 { n-- }
func add(a, b int) int { return a + b }` },
        { title: 'Slices and sorting', code: `import "sort"
a := []int{3, 1, 2}
a = append(a, 4)
sort.Ints(a)
grid := make([][]int, 3)
for i := range grid { grid[i] = make([]int, 4) }
part := a[0:2]` },
        { title: 'Maps and sets', code: `freq := make(map[int]int)
freq[x]++
seen := make(map[int]bool)
seen[x] = true
_, exists := seen[x]
for key, value := range freq { _, _ = key, value }` },
        { title: 'Stack and queue', code: `stack := []int{}
stack = append(stack, 1)
top := stack[len(stack)-1]
stack = stack[:len(stack)-1]
queue := []int{1, 2, 3}
head := 0
front := queue[head]
head++` },
        { title: 'Strings and I/O', code: `import (
    "fmt"
    "strings"
)
words := strings.Fields(s)
joined := strings.Join(words, ",")
chars := []rune(s) // Unicode code points
var n int
fmt.Scan(&n)
fmt.Println(n)` }
    ] }
};

for (const [language, sheet] of Object.entries(cheatSheets)) {
    for (const section of sheet.sections) {
        const title = section.title.toLowerCase();
        section.group = /class|struct|exception|result|type/.test(title) ? 'Language basics'
            : /loop|variable|function/.test(title) ? 'Language basics'
            : /i\/o|input|output/.test(title) ? 'Input and output'
            : /stack|queue|heap/.test(title) ? 'Data structures'
            : /map|set|dictionary|dictionaries/.test(title) ? 'Data structures'
            : /string/.test(title) ? 'Strings'
            : 'Arrays and collections';
    }
    sheet.sections.push(...(extraSections[language] ?? []));
    sheet.sections.push(...(patternSections[language] ?? []));
}
