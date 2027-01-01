# 任务交接 · /handoff

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/pipeline/handoff/SKILL.md) · 手动调用

<!-- usage -->
## What it does

Writes a handoff document summarising the current conversation so a fresh agent can pick the work up, saved to the user's OS temporary directory rather than the workspace.

## When to reach for it

Type /handoff when a session is getting long and the work must continue elsewhere.

## It's working if

- The reply always includes the file's absolute path, and the filename carries a timestamp so handoffs never overwrite each other.

## Where it fits

Compacting a long session into a portable briefing for another agent.
