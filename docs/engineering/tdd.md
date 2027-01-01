# 测试驱动开发 · /tdd

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/tdd/SKILL.md) · 可自动调用

<details>
<summary>关联技能（1）</summary>

- [codebase-design](../../skills/engineering/codebase-design/SKILL.md)

</details>

<!-- usage -->
## What it does

Runs the red-green-refactor loop so each cycle produces tests worth keeping: agree on the seams under test first, then write one failing test, make it pass, refactor.

## When to reach for it

Type /tdd when building features or fixing bugs test-first.

## It's working if

- No test is written at an unconfirmed seam; test names follow the project's GLOSSARY.md when one exists.

## Where it fits

Test-driven feature work or bugfixes where the tests must survive the implementation.
