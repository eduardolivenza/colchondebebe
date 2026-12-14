---
name: session-log
description: Record what was done in this session in docs/PROGRESS.md, any lasting decisions in docs/DECISIONS.md, and resolved or new weak points in docs/IMPROVEMENTS.md. Use at the end of a work session, when the user says "log this", "update progress", "wrap up", or before switching to another task.
---

# Session log

1. **Facts from this session only:** files changed, commands run and their results, what was verified
   (tests, build, looked at in the browser) and what wasn't. Never log what you didn't do or check.
2. **`docs/PROGRESS.md`:** add `## YYYY-MM-DD · short title` with bullets after the last session entry
   (the file is chronological, oldest first), then update **Next** (tick off, re-order, add).
3. **`docs/DECISIONS.md`:** append `## YYYY-MM-DD · decision` with **Why:** for any choice future
   sessions shouldn't silently reverse (data model, legal, privacy, Amazon, safety, tooling). Mark
   unverified external facts "— unverified".
4. **`docs/IMPROVEMENTS.md`:** strike or remove weak points that were fixed (mention the date), add new
   ones found.
5. If structure, commands or rules changed, update `CLAUDE.md` and `docs/ARCHITECTURE.md`.
6. Show the user a short summary of what was logged. Docs changes go through a branch and PR like any
   other change (`CLAUDE.md`).
