# Algorithm patterns

The dashboard **Patterns** tab groups problems by technique across enabled courses and installed packs. A problem can appear in multiple groups. Use the **Problem set** filter to see one set or all sets. Open a card to see its problems and progress, and use **Back to patterns** to return. Search and sort help narrow the cards; **Clear filters** resets the selection.

On a problem page, expand the optional **Algorithm pattern** hint to reveal
technique names and explanations. The hint stays collapsed until you choose to
open it. For a separate guided example, use **Sample Dry Run** where available.
It demonstrates a built-in algorithm and does not trace your submitted code.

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
