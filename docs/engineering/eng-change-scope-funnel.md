# 改动范围 · /eng-change-scope-funnel

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-change-scope-funnel/SKILL.md) · 可自动调用

<!-- usage -->
## What it does

Converts a task into an explicit change whitelist through four stages: keyword net, call-chain trace, blast radius classification, and whitelist contract. Prevents collateral edits by making everything outside the whitelist off-limits.

## When to reach for it

The agent invokes it between planning and execution, before risky changes, or whenever a planned edit might touch shared code. Users can type /eng-change-scope-funnel to demand a scoped whitelist before authorizing work.

## It's working if

- The whitelist exists before the first edit.
- Every listed file has a class, reason, and expected change size.
- Any out-of-whitelist need triggered a documented re-funnel instead of a silent expansion.

## Where it fits

Bridge stage between eng-plan and eng-execute; mandatory inside refactor and hotfix pipelines.
