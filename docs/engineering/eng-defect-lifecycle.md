# 缺陷处理 · /eng-defect-lifecycle

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-defect-lifecycle/SKILL.md) · 手动调用

<details>
<summary>关联技能（5）</summary>

- [eng-bugfix-rca](../../skills/engineering/eng-bugfix-rca/SKILL.md)
- [eng-bugfix-implement](../../skills/engineering/eng-bugfix-implement/SKILL.md)
- [eng-validate](../../skills/engineering/eng-validate/SKILL.md)
- [eng-git-commit](../../skills/engineering/eng-git-commit/SKILL.md)
- [prod-execution-report](../../skills/productivity/prod-execution-report/SKILL.md)

</details>

<!-- usage -->
## What it does

Runs the complete bug-fix loop automatically: RCA with repro evidence, human RCA sign-off, surgical fix, full regression validation, atomic commit, and fix retrospective.

## When to reach for it

Type /eng-defect-lifecycle when reporting a bug that needs full remediation, or when the agent detects a confirmed defect requiring the RCA-to-commit loop.

## It's working if

- The RCA document exists before any code change.
- The fix includes a regression test derived from the repro loop.
- The validation suite is green and the retrospective is archived.

## Where it fits

Standalone defect pipeline, parallel to the full feature lifecycle.
