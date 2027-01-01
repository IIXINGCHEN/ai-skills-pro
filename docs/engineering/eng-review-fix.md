# 审查项修复 · /eng-review-fix

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-review-fix/SKILL.md) · 可自动调用

<details>
<summary>关联技能（5）</summary>

- [eng-code-review](../../skills/engineering/eng-code-review/SKILL.md)
- [eng-analyze-codebase](../../skills/engineering/eng-analyze-codebase/SKILL.md)
- [eng-adversarial-audit](../../skills/engineering/eng-adversarial-audit/SKILL.md)
- [eng-hardening-review](../../skills/engineering/eng-hardening-review/SKILL.md)
- [eng-validate](../../skills/engineering/eng-validate/SKILL.md)

</details>

<!-- usage -->
## What it does

Systematically applies fixes for issues identified in code review reports with automated regression tests.

## When to reach for it

Type /eng-review-fix, or the agent reaches for it after review reports are generated.

## Where it fits

Consumes findings from eng-code-review and feeds back into eng-validate.
