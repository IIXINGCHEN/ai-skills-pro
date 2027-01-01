# 界面规范检查 · /web-design-guidelines

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/design/web-design-guidelines/SKILL.md) · 可自动调用

<!-- usage -->
## What it does

Audits UI code against the published web-interface-guidelines rule set (layout, typography, color, accessibility). It fetches the rules fresh before each review, reads the files under review, and reports violations in the rule set's compact `file:line` format.

## When to reach for it

Type /web-design-guidelines when asked to review UI, check accessibility, or audit a design.

## It's working if

- Violations reported per the rule set's prescribed format.
- Rules always freshly fetched; the skill only orchestrates, the rules live upstream under MIT.

## Where it fits

UI review gates; pairs with improve-animations for motion-specific checks.
