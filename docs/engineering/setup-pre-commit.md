# 提交前检查 · /setup-pre-commit

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/setup-pre-commit/SKILL.md) · 手动调用

<!-- usage -->
## What it does

Installs Husky plus lint-staged plus Prettier and wires up the pre-commit hook, detecting the package manager from the lockfile first (npm, pnpm, yarn or bun).

## When to reach for it

Type /setup-pre-commit when a repo needs commit-time formatting, typechecking or tests.

## It's working if

- It stages the changes and asks the user to confirm before committing anything.

## Where it fits

Adding pre-commit hooks to a JavaScript/TypeScript repository.
