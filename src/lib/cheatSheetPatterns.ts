import type { CheatSection } from './cheatSheets';

export const patternSections: Record<string, CheatSection[]> = {
    "java": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "int left = 0;\nlong sum = 0, best = Long.MIN_VALUE;\nfor (int right = 0; right < a.length; right++) {\n    sum += a[right];\n    if (right - left + 1 > k) sum -= a[left++];\n    if (right - left + 1 == k) best = Math.max(best, sum);\n}"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "int l = 0, r = a.length - 1;\nwhile (l < r) {\n    long sum = (long) a[l] + a[r];\n    if (sum == target) break;\n    if (sum < target) l++; else r--;\n} // sorted array"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));"
        }
    ],
    "cpp": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "int left = 0;\nlong long sum = 0, best = LLONG_MIN;\nfor (int r = 0; r < (int)a.size(); ++r) {\n    sum += a[r];\n    if (r - left + 1 > k) sum -= a[left++];\n    if (r - left + 1 == k) best = std::max(best, sum);\n}"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "int l = 0, r = (int)a.size() - 1;\nwhile (l < r) {\n    long long sum = 1LL * a[l] + a[r];\n    if (sum == target) break;\n    if (sum < target) ++l; else --r;\n} // sorted vector"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "std::sort(intervals.begin(), intervals.end(),\n    [](const auto& a, const auto& b) { return a[0] < b[0]; });"
        }
    ],
    "python": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "left = total = 0\nbest = float(\"-inf\")\nfor right, x in enumerate(a):\n    total += x\n    if right - left + 1 > k:\n        total -= a[left]\n        left += 1\n    if right - left + 1 == k:\n        best = max(best, total)"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "l, r = 0, len(a) - 1\nwhile l < r:\n    total = a[l] + a[r]\n    if total == target:\n        break\n    if total < target:\n        l += 1\n    else:\n        r -= 1  # sorted list"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "intervals.sort(key=lambda interval: interval[0])\nby_end = sorted(intervals, key=lambda interval: interval[1])"
        }
    ],
    "typescript": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "let left = 0, sum = 0, best = -Infinity;\nfor (let r = 0; r < a.length; r++) {\n    sum += a[r];\n    if (r - left + 1 > k) sum -= a[left++];\n    if (r - left + 1 === k) best = Math.max(best, sum);\n}"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "let l = 0, r = a.length - 1;\nwhile (l < r) {\n    const sum = a[l] + a[r];\n    if (sum === target) break;\n    if (sum < target) l++; else r--;\n} // sorted array"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "intervals.sort((a, b) => a[0] - b[0]);"
        }
    ],
    "javascript": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "let left = 0, sum = 0, best = -Infinity;\nfor (let r = 0; r < a.length; r++) {\n    sum += a[r];\n    if (r - left + 1 > k) sum -= a[left++];\n    if (r - left + 1 === k) best = Math.max(best, sum);\n}"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "let l = 0, r = a.length - 1;\nwhile (l < r) {\n    const sum = a[l] + a[r];\n    if (sum === target) break;\n    if (sum < target) l++; else r--;\n} // sorted array"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "intervals.sort((a, b) => a[0] - b[0]);"
        }
    ],
    "php": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "$left = $sum = 0;\n$best = -INF;\nforeach ($a as $r => $x) {\n    $sum += $x;\n    if ($r - $left + 1 > $k) $sum -= $a[$left++];\n    if ($r - $left + 1 == $k) $best = max($best, $sum);\n}"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "$l = 0; $r = count($a) - 1;\nwhile ($l < $r) {\n    $sum = $a[$l] + $a[$r];\n    if ($sum == $target) break;\n    if ($sum < $target) $l++; else $r--;\n} // sorted list"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "usort($intervals, fn($a, $b) => $a[0] <=> $b[0]);"
        }
    ],
    "csharp": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "int left = 0;\nlong sum = 0, best = long.MinValue;\nfor (int r = 0; r < a.Length; r++) {\n    sum += a[r];\n    if (r - left + 1 > k) sum -= a[left++];\n    if (r - left + 1 == k) best = Math.Max(best, sum);\n}"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "int l = 0, r = a.Length - 1;\nwhile (l < r) {\n    long sum = (long)a[l] + a[r];\n    if (sum == target) break;\n    if (sum < target) l++; else r--;\n} // sorted array"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "Array.Sort(intervals, (a, b) => a[0].CompareTo(b[0]));"
        }
    ],
    "rust": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "let (mut left, mut sum, mut best) = (0usize, 0i64, i64::MIN);\nfor (r, &x) in a.iter().enumerate() {\n    sum += x as i64;\n    if r - left + 1 > k { sum -= a[left] as i64; left += 1; }\n    if r - left + 1 == k { best = best.max(sum); }\n}"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "let (mut l, mut r) = (0usize, a.len());\nwhile l < r && r - l > 1 {\n    let sum = a[l] as i64 + a[r - 1] as i64;\n    if sum == target { break; }\n    if sum < target { l += 1; } else { r -= 1; }\n} // sorted vector"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "intervals.sort_unstable_by_key(|a| a[0]);"
        }
    ],
    "go": [
        {
            "group": "Algorithms",
            "title": "Sliding window · fixed size",
            "code": "left := 0\nvar sum int64\nbest := int64(-1 << 63)\nfor r, x := range a {\n    sum += int64(x)\n    if r-left+1 > k { sum -= int64(a[left]); left++ }\n    if r-left+1 == k && sum > best { best = sum }\n}"
        },
        {
            "group": "Algorithms",
            "title": "Two pointers · sorted input",
            "code": "l, r := 0, len(a)-1\nfor l < r {\n    sum := int64(a[l]) + int64(a[r])\n    if sum == int64(target) { break }\n    if sum < int64(target) { l++ } else { r-- }\n} // sorted slice"
        },
        {
            "group": "Algorithms",
            "title": "Custom sorting · intervals",
            "code": "import \"sort\"\nsort.Slice(intervals, func(i, j int) bool {\n    return intervals[i][0] < intervals[j][0]\n})"
        }
    ]
};
