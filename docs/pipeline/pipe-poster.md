# 广告海报制作 · /pipe-poster

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/pipeline/pipe-poster/SKILL.md) · 手动调用

<details>
<summary>关联技能（3）</summary>

- [prod-ad-brief](../../skills/productivity/prod-ad-brief/SKILL.md)
- [vis-ad-style](../../skills/design/vis-ad-style/SKILL.md)
- [prod-ad-lexicon](../../skills/productivity/prod-ad-lexicon/SKILL.md)

</details>

<!-- usage -->
## What it does

Runs the poster loop for one offer: brief, style, lexicon, render, proofread, Moments post, delivery. One gated, resumable run per poster, with the frozen brief as the single human gate.

## When to reach for it

Type /pipe-poster when a product poster needs producing from brief to final render.

## It's working if

- Rendering scripts are checked in and deterministic; the proofread stage rejects renders with illegible or non-compliant text.

## Where it fits

Producing advertising posters through a repeatable, auditable pipeline.
