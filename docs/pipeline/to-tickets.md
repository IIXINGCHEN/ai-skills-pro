# 规格拆单 · /to-tickets

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/pipeline/to-tickets/SKILL.md) · 手动调用

<!-- usage -->
## What it does

Breaks a plan, spec or conversation into a set of tracer-bullet tickets: thin vertical slices, each declaring the tickets that block it.

## When to reach for it

Type /to-tickets when a spec or plan needs splitting into ordered, agent-sized work items.

## It's working if

- Tickets are local files by default; each one names its blocking edges so the execution order is derivable.

## Where it fits

Decomposing a spec into an ordered ticket graph for implementation.
