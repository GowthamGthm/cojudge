# Algorithm patterns

The dashboard **Patterns** tab groups problems by technique across enabled courses and installed packs. A problem can appear in multiple groups. Select a progress card to see recommended unsolved problems and revision links, or choose **Show all problems** to apply the pattern filter.

Bundled problems use the curated mapping in `src/lib/algorithmPatterns.ts` plus their metadata category where recognized. Other problems use their recognized category unless they provide explicit patterns. Problems without a recognized tag appear under **Unclassified**.

For a custom problem or plugin, add an optional list to `metadata.json`:

```json
{
  "id": "two-sum",
  "title": "Two Sum",
  "difficulty": "Easy",
  "category": "array",
  "patterns": ["Arrays", "Hash Map"]
}
```

Explicit patterns take precedence over the built-in mapping. Names are normalized for matching, so `Sliding Window` and `sliding-window` refer to the same pattern. Refresh the dashboard after editing metadata.
