# 广告卖点 · /prod-ad-brief

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/productivity/prod-ad-brief/SKILL.md) · 可自动调用

<details>
<summary>关联技能（1）</summary>

- [prod-briefing-loop](../../skills/productivity/prod-briefing-loop/SKILL.md)

</details>

<!-- usage -->
## What it does

Settles what an ad must sell before any design work: offer, customer, pain, reward, single action, channel, and the provable facts behind every claim. The output is a frozen Ad Brief (`posters/<slug>/brief.md`, status `FROZEN`) that every later stage (style, lexicon, render, copy) reads from.

## When to reach for it

Type /prod-ad-brief when starting ad or poster work, or when the brief is missing or not yet `FROZEN`.

## It's working if

- Every template field is filled and tagged `stated` or `inferred`.
- Every claim fact (price, speed, guarantee, licence) is user-confirmed or removed.
- `brief.md` exists with status `FROZEN` and the confirmation recorded.

## Where it fits

First stage of the ad pipeline: prod-ad-brief → vis-ad-style → prod-ad-lexicon → render.
