# 需求简报 · /prod-briefing-loop

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/productivity/prod-briefing-loop/SKILL.md) · 可自动调用

<!-- usage -->
## What it does

Establishes a strict four-stage alignment protocol: Clarify with key questions -> Playback and freeze Brief contract -> Generate deliverable -> Perform post-generation Gap Review. Grounded in the three-tier hierarchy: Context (who you are) -> Brief (what this mission aims to achieve) -> Prompt (immediate step).

## When to reach for it

Type /prod-briefing-loop when processing ambiguous, multi-variable, or high-stakes requests to prevent hallucinations and unaligned outputs. Skip for atomic deterministic tasks (translation, typo fix, simple sorting).

## It's working if

- The agent pauses to ask 3 to 5 high-impact clarification questions instead of guessing.
- The agent plays back a structured Brief contract for confirmation prior to generation.
- A Gap Review self-audit is attached at the end of the deliverable.

## Where it fits

Upstream requirements gathering and task initialization, feeds into PRD creation, specification design, or direct deliverable generation.
