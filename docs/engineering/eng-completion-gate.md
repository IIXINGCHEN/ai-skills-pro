# 交付验收 · /eng-completion-gate

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-completion-gate/SKILL.md) · 可自动调用

<!-- usage -->
## What it does

Audits every completion claim against verifiable evidence artifacts and issues one of three verdicts: DONE, DONE-WITH-ACCEPTED-RISKS, or BLOCKED. Blocks unverified completion claims by treating missing artifacts as unmet criteria.

## When to reach for it

The agent invokes it at the end of any pipeline, stage, or task before declaring completion. Users can also type /eng-completion-gate to force an evidence audit of any claimed-done work.

## It's working if

- Every criterion maps to a real artifact verified by tool inspection.
- No completion claim is supported by prose alone.
- The verdict is one of the three canonical states and is recorded.

## Where it fits

Final gate of the enterprise lifecycle and every autopilot orchestrator, before git delivery or archival.
