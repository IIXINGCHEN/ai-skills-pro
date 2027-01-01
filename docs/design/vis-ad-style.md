# 广告视觉方向 · /vis-ad-style

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/design/vis-ad-style/SKILL.md) · 可自动调用

<details>
<summary>关联技能（1）</summary>

- [prod-ad-brief](../../skills/productivity/prod-ad-brief/SKILL.md)

</details>

<!-- usage -->
## What it does

Routes a FROZEN Ad Brief to one visual style and writes a Style Spec: style route, palette tokens with hex codes, type pairing, canvas zone map, and a staged value-leap hero scene.

## When to reach for it

Type /vis-ad-style after prod-ad-brief freezes the brief.

## It's working if

- Exactly one route chosen, with a one-sentence reason tied to the brief.
- Every color is a hex token; exactly one accent carries the reward word, badge, and button.

## Where it fits

Second stage of the ad pipeline: prod-ad-brief → vis-ad-style → prod-ad-lexicon.
