---
name: commit
description: Check, stage and commit the current changes with a clean conventional-commit message. Run only when the user types /commit.
disable-model-invocation: true
argument-hint: "[optional commit message or hint]"
---

# /commit — check and commit changes

Arguments (optional message or hint): $ARGUMENTS

1. **Make sure this is a git repo.** Run `git rev-parse --is-inside-work-tree`. If it is not, stop and ask the user whether to run `git init` (and, if they want, `git branch -M main`). Do not init without asking.
2. **Look at what changed.** Run `git status` and `git diff` (plus `git diff --staged`). If nothing changed, say so and stop.
3. **Refuse junk and secrets.** Never stage `node_modules/`, `dist/`, `.env*`, `*.local`, `.claude/settings.local.json`, logs, or stray screenshots. If any of those show up as untracked, add them to `.gitignore` instead and tell the user. If a file looks like it holds a secret (API key, token, password), stop and warn the user.
4. **Verify the code.** Run `npm run lint` and `npm run build`. If either fails, show the errors and stop — do not commit broken code unless the user explicitly says to.
5. **Stage by name.** `git add` the specific files that belong to this change (not `git add -A` blindly). If the changes cover unrelated things, suggest splitting them into separate commits.
6. **Write the message** in Conventional Commits form, using $ARGUMENTS if given:
   - `type(scope): short summary` — imperative, lower case, no trailing period, ≤ 72 chars.
   - Types: `feat`, `fix`, `style`, `refactor`, `perf`, `docs`, `chore`, `build`.
   - Optional body: what changed and why, wrapped at 72 chars.
   - End with the attribution line Claude Code's system instructions specify, if any.
7. **Commit** with `git commit`. Never use `--no-verify` or `--amend` unless the user asks.
8. **Report** the commit hash and summary with `git log --oneline -1`. Do not push — that is `/push`.
