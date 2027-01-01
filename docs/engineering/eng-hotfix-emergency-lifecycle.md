# 紧急修复 · /eng-hotfix-emergency-lifecycle

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-hotfix-emergency-lifecycle/SKILL.md) · 手动调用

<details>
<summary>关联技能（4）</summary>

- [eng-bugfix-rca](../../skills/engineering/eng-bugfix-rca/SKILL.md)
- [eng-bugfix-implement](../../skills/engineering/eng-bugfix-implement/SKILL.md)
- [eng-validate](../../skills/engineering/eng-validate/SKILL.md)
- [eng-git-commit](../../skills/engineering/eng-git-commit/SKILL.md)

</details>

<!-- usage -->
## What it does

Executes the fast-track emergency pipeline for P0/P1 production incidents: time-boxed root cause lock, human approval gate, minimal surgical diff, targeted smoke regression, hotfix branch delivery, and a mandatory postmortem.

## When to reach for it

Type /eng-hotfix-emergency-lifecycle during live incident response when production is broken and speed matters with safety rails.

## It's working if

- Root cause was locked with reproducible evidence before any fix.
- The minimal diff passed smoke tests and shipped on a hotfix branch.
- The postmortem document was completed after stabilization.

## Where it fits

Standalone emergency pipeline, deliberately bypassing full SDD ceremony.
