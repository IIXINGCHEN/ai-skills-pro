# Git 操作提醒 · /git-guardrails-claude-code

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/git-guardrails-claude-code/SKILL.md) · 手动调用

<!-- usage -->
## What it does

Sets up a PreToolUse hook that intercepts and blocks dangerous git commands (push, reset --hard, clean -fd, branch -D and variants) before Claude Code executes them.

## When to reach for it

Type /git-guardrails-claude-code when working in a repo where destructive git operations must be impossible by default.

## It's working if

- The hook parses the actual subcommand after stripping git global flags, and fails closed when its jq dependency is missing.

## Where it fits

Any repo where an agent writes code and push/reset/clean must never happen implicitly.
