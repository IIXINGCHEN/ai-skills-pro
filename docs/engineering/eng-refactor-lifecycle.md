# 渐进重构 · /eng-refactor-lifecycle

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-refactor-lifecycle/SKILL.md) · 手动调用

<details>
<summary>关联技能（8）</summary>

- [eng-git-pr](../../skills/engineering/eng-git-pr/SKILL.md)
- [eng-analyze-codebase](../../skills/engineering/eng-analyze-codebase/SKILL.md)
- [eng-spec](../../skills/engineering/eng-spec/SKILL.md)
- [eng-plan](../../skills/engineering/eng-plan/SKILL.md)
- [eng-execute](../../skills/engineering/eng-execute/SKILL.md)
- [eng-multidimensional-audit](../../skills/engineering/eng-multidimensional-audit/SKILL.md)
- [eng-validate](../../skills/engineering/eng-validate/SKILL.md)
- [eng-git-commit](../../skills/engineering/eng-git-commit/SKILL.md)

</details>

<!-- usage -->
## What it does

Executes safe progressive refactoring: hotspot analysis, behavior-preservation contracts with characterization tests, phased strangler plan, small-step execution with per-step regression checks, post-refactor audit, and PR delivery.

## When to reach for it

Type /eng-refactor-lifecycle when modernizing legacy systems or restructuring hotspots where observable behavior must remain identical.

## It's working if

- Characterization tests passed before and after every refactor step.
- Zero behavioral drift was detected at any step.
- The full validation suite and post-refactor audit are green.

## Where it fits

Standalone modernization pipeline built on top of the SDD core skills.
