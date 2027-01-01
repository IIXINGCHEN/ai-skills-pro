# 讨论转规格 · /to-spec

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/pipeline/to-spec/SKILL.md) · 手动调用

<!-- usage -->
## What it does

Takes the current conversation context and codebase understanding and produces a spec. It does not interview the user; it synthesises what is already known, with seam confirmation as the only allowed exception.

## When to reach for it

Type /to-spec when a discussion has converged and needs freezing into a spec.

## It's working if

- The frozen copy always lands at a known path so downstream stages can find it without guessing.

## Where it fits

Turning an explored conversation into an implementation-ready specification.
