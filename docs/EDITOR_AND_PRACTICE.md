# Editor and practice guide

## Editing code

Right-click in the editor and choose **Format Code**. Formatting uses the
editor's indentation setting. Java, C++, Python, TypeScript, PHP, C#, Rust,
Go and SQLite SQL have formatters. SQL keywords are uppercased. Formatting is
an edit and can be undone with the editor's Undo command. If a formatter cannot
parse the code, the editor shows an error and leaves the text unchanged.

Open **Syntax Cheat Sheet** from the editor toolbar beside Whiteboard, or from
the context menu. Search the sheet and expand a group to look up syntax for
the selected language.

Open **Editor Settings** to change indentation, turn auto-suggestions or
debugging on or off, and choose **Helpful explanations** or **Raw javac output**
for Java compiler messages. Java suggestions include names found in the
current code. Suggestions also use the editor's current document when enabled.

## Debugging and running

Enable debugging in Editor Settings. For supported languages, click the gutter
beside a line to toggle a breakpoint, then start Debug. Use the step controls to
move through execution and inspect available values. Java can use the local
Java runtime plugin for JDI debugging. Without a suitable local runtime,
the debugger may use Docker. Install the relevant runtime from **Plugins**
or configure Docker under **Docker settings**. SQL uses SQLite for judging and
does not use the step debugger.

## Learning aids

- **Algorithm pattern** is an optional hint on a problem. Expand it when you
  want to reveal the technique names and explanations.
- **Sample Dry Run** walks through a built-in example algorithm one step at a
  time. Change the sample input or algorithm where offered, then step through
  the trace. It illustrates that algorithm and does not execute your code.
- **Patterns** on the dashboard groups problems by technique. Select a problem
  set to narrow the results, search or sort the cards, and open a pattern to see
  its problems. See [Algorithm patterns](ALGORITHM_PATTERNS.md) for custom tags.
- The dashboard supports difficulty, language, solved status, bookmarks,
  recent activity and revision filters. **Clear filters** resets the active
  filters. Progress indicators and practice analytics help track solved work.
- The dashboard caches its problem catalog for faster navigation. Use the
  refresh icon to pick up manual file edits. Installing, upgrading, removing,
  enabling or disabling a problem pack refreshes the cache automatically.

## SQL problems

Install SQL 50 from **Plugins → Explore**. Its required SQLite runtime is
installed with the pack. After **Run** or **Submit**, use **View** on a test
input to inspect the named tables. SQL results are displayed as tables when
available. Right-click **Format Code** to format a SQLite query.
