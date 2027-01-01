# 本地打包交付 · /pipeline

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/pipeline/pipeline/SKILL.md) · 手动调用

<details>
<summary>关联技能（21）</summary>

- [ask-matt](../../skills/design/ask-matt/SKILL.md)
- [grilling](../../skills/pipeline/grilling/SKILL.md)
- [to-spec](../../skills/pipeline/to-spec/SKILL.md)
- [to-tickets](../../skills/pipeline/to-tickets/SKILL.md)
- [implement](../../skills/engineering/implement/SKILL.md)
- [wayfinder](../../skills/pipeline/wayfinder/SKILL.md)
- [retro](../../skills/productivity/retro/SKILL.md)
- [handoff](../../skills/pipeline/handoff/SKILL.md)
- [improve-codebase-architecture](../../skills/pipeline/improve-codebase-architecture/SKILL.md)
- [tdd](../../skills/engineering/tdd/SKILL.md)
- [eng-code-review](../../skills/engineering/eng-code-review/SKILL.md)
- [diagnosing-bugs](../../skills/engineering/diagnosing-bugs/SKILL.md)
- [prototype](../../skills/productivity/prototype/SKILL.md)
- [research](../../skills/productivity/research/SKILL.md)
- [domain-modeling](../../skills/engineering/domain-modeling/SKILL.md)
- [web-design-guidelines](../../skills/design/web-design-guidelines/SKILL.md)
- [improve-animations](../../skills/design/improve-animations/SKILL.md)
- [frontend-design](../../skills/design/frontend-design/SKILL.md)
- [implement-spec](../../skills/engineering/implement-spec/SKILL.md)
- [vis-product-design](../../skills/design/vis-product-design/SKILL.md)
- [apple-design](../../skills/design/apple-design/SKILL.md)

</details>

<!-- usage -->
## What it does

Runs one delivery through the full pipeline: requirements, then an implement-audit-test inner loop that must come out clean before leaving, then global audit plus global test as dual release gates.

## When to reach for it

Type /pipeline when the user explicitly asks to run the full pipeline on a piece of work.

## It's working if

- Three hard constraints: the inner loop never ships dirty, nothing ships without both global gates green, and no mocks or demo data ever enter a deliverable.

## Where it fits

End-to-end delivery where audit and test gates are non-negotiable.
