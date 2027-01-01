# 发布窗口 · /eng-release-ops-lifecycle

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-release-ops-lifecycle/SKILL.md) · 手动调用

<details>
<summary>关联技能（3）</summary>

- [eng-destructive-safety-gate](../../skills/engineering/eng-destructive-safety-gate/SKILL.md)
- [eng-docker-update](../../skills/engineering/eng-docker-update/SKILL.md)
- [eng-linux-security](../../skills/engineering/eng-linux-security/SKILL.md)

</details>

<!-- usage -->
## What it does

Automates release windows end to end: pre-flight inventory, human window approval, approved container updates with health probes, optional server hardening, rollback plan generation, and an operations report.

## When to reach for it

Type /eng-release-ops-lifecycle when executing a release window or routine production maintenance across containers and servers.

## It's working if

- The change set with old vs new digests was approved before deployment.
- Every recreated container passed its health probe.
- An executable rollback plan and operations report were produced.

## Where it fits

Standalone operations pipeline composing eng-docker-update and eng-linux-security.
