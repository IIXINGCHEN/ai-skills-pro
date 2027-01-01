# 规格驱动交付 · /eng-enterprise-lifecycle

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-enterprise-lifecycle/SKILL.md) · 手动调用

<details>
<summary>关联技能（18）</summary>

- [eng-analyze-codebase](../../skills/engineering/eng-analyze-codebase/SKILL.md)
- [eng-change-scope-funnel](../../skills/engineering/eng-change-scope-funnel/SKILL.md)
- [eng-code-review](../../skills/engineering/eng-code-review/SKILL.md)
- [eng-multidimensional-audit](../../skills/engineering/eng-multidimensional-audit/SKILL.md)
- [eng-adversarial-audit](../../skills/engineering/eng-adversarial-audit/SKILL.md)
- [prod-briefing-loop](../../skills/productivity/prod-briefing-loop/SKILL.md)
- [eng-prime-context](../../skills/engineering/eng-prime-context/SKILL.md)
- [prod-create-prd](../../skills/productivity/prod-create-prd/SKILL.md)
- [eng-spec](../../skills/engineering/eng-spec/SKILL.md)
- [eng-plan](../../skills/engineering/eng-plan/SKILL.md)
- [eng-execute](../../skills/engineering/eng-execute/SKILL.md)
- [eng-validate](../../skills/engineering/eng-validate/SKILL.md)
- [eng-review-fix](../../skills/engineering/eng-review-fix/SKILL.md)
- [eng-completion-gate](../../skills/engineering/eng-completion-gate/SKILL.md)
- [eng-git-commit](../../skills/engineering/eng-git-commit/SKILL.md)
- [eng-git-pr](../../skills/engineering/eng-git-pr/SKILL.md)
- [prod-execution-report](../../skills/productivity/prod-execution-report/SKILL.md)
- [eng-hardening-review](../../skills/engineering/eng-hardening-review/SKILL.md)

</details>

<!-- usage -->
## What it does

Orchestrates the entire enterprise development lifecycle automatically across 13 stages and 3 human gates: briefing with fast-path classification, context priming, optional PRD, spec freezing, whitelist-scoped planning, bounded execution, validation-first quality gauntlet, first-pass multi-angle review, remediation loop, independent fix verification, completion verdict, authorization-gated push, and retrospective archival.

## When to reach for it

Type /eng-enterprise-lifecycle when starting any new feature, service, or major production capability that requires full-lifecycle rigor with minimal command friction. The fast-path rule adapts the chain for small tasks.

## Common questions

**Why is validation before review?**
Automated gates (lint, types, tests, build) catch mechanical issues so human-style review focuses on design, security, and spec alignment instead of testable defects.

**Why is the completion verdict before push?**
A BLOCKED verdict after pushing would leave remote state unverified. The gate halts delivery while recovery is still free.

## It's working if

- The pipeline progresses automatically through the 13 stages.
- The reviewed revision passed the required checks. Failed or missing evidence blocks delivery.
- The agent pauses only at the three human gates (Brief, Plan plus whitelist, Push authorization).
- All artifacts (specs, plans, whitelists, test logs, audit reports, verdicts, retrospective) are saved to their designated paths.

## Where it fits

Primary end-to-end entry point for production software development.
