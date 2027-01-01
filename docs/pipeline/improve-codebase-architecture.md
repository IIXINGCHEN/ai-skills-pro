# 架构改进建议 · /improve-codebase-architecture

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/pipeline/improve-codebase-architecture/SKILL.md) · 手动调用

<details>
<summary>关联技能（3）</summary>

- [codebase-design](../../skills/engineering/codebase-design/SKILL.md)
- [grilling](../../skills/pipeline/grilling/SKILL.md)
- [domain-modeling](../../skills/engineering/domain-modeling/SKILL.md)

</details>

<!-- usage -->
## What it does

Scans a codebase for deepening opportunities, refactors that turn shallow modules into deep ones, presents them as a visual HTML report, then grills through whichever one is picked. The report is a single self-contained file with inline styles and SVG, no external requests.

## When to reach for it

Type /improve-codebase-architecture when a codebase feels shallow and needs structural deepening.

## It's working if

- It plans the improvement as an implementation-ready brief; it does not rewrite the code itself.

## Where it fits

Finding and prioritising architectural deepening work in an existing codebase.
