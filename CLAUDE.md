@AGENTS.md

## Claude Code

Before every `git commit`, run the two skills in this order. Don't skip either, and don't replace them with a check of your own, even for small commits.

1. **`cognitive-ergonomics`**: stage the changes, then pass it the changed files and the draft commit message. It runs in the `cognitive-ergonomics` subagent on `claude-opus-5-5` with `effort: medium`, rewrites the human-readable text in those files and returns a report with the rewritten message. Wait for the report, review `git diff` and stage what you keep.
2. **`check-personal-data`**, on the final version: the staged files and the message from that report.

About `check-personal-data`:

- Pass the draft commit message as its argument. It runs in the `personal-data-check` subagent on `claude-opus-5-5` with `effort: high`.
- Act on its result: BLOCK → fix and rerun; WARN → ask the user; PASS → `git commit -S`.
