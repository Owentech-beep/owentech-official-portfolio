---
name: push
description: Commit any pending changes (same checks as /commit), then push the current branch to its remote. Run only when the user types /push.
disable-model-invocation: true
argument-hint: "[optional commit message or hint]"
---

# /push — commit and push

Arguments (optional message or hint): $ARGUMENTS

1. **Commit first if needed.** If `git status` shows uncommitted changes, follow every step of `.claude/skills/commit/SKILL.md` (lint, build, no secrets, conventional message) using $ARGUMENTS as the message hint. If the working tree is clean, go on.
2. **Check the remote.** Run `git remote -v`. If there is no remote, stop and ask the user for the repository URL (e.g. `https://github.com/<user>/portfolio.git`), then run `git remote add origin <url>` once they give it.
3. **Check the branch.** Run `git branch --show-current`. If it is detached, stop and ask.
4. **Sync before pushing.** If the branch already has an upstream, run `git fetch` and `git status -sb`. If the remote is ahead, run `git pull --rebase`; if that hits conflicts, stop and show them — do not resolve them by discarding work.
5. **Push.** First push of a branch: `git push -u origin <branch>`. Otherwise: `git push`.
   - Never `--force` or `--force-with-lease` unless the user explicitly asks in this conversation.
6. **Report** the branch, the commits pushed (`git log --oneline @{u}~N..@{u}` or the last few), and the remote URL.
