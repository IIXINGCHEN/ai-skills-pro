# 异常与一致性检查 · /eng-hardening-review

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-hardening-review/SKILL.md) · 可自动调用

<!-- usage -->
## What it does

Performs a deep hardening audit on two axes: data integrity (real data sources, schema consistency across layers, migration compatibility) and error-handling completeness across six failure surfaces (API, file, database, network, configuration, input).

## When to reach for it

Type /eng-hardening-review before release candidates, after wiring new data flows, or whenever mock-to-real replacement needs verification.

## It's working if

- Every runtime data reference resolves to a verified real origin.
- The error handling matrix has a per-surface verdict with no silent catches.
- Findings include severity, location, and concrete fix directions.

## Where it fits

Deep companion to eng-multidimensional-audit; feeds findings into eng-review-fix.
