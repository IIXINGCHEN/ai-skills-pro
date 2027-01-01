# 功能开发与交付 · /pipe-ship

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/pipeline/pipe-ship/SKILL.md) · 手动调用

<details>
<summary>关联技能（10）</summary>

- [grilling](../../skills/pipeline/grilling/SKILL.md)
- [to-spec](../../skills/pipeline/to-spec/SKILL.md)
- [to-tickets](../../skills/pipeline/to-tickets/SKILL.md)
- [implement](../../skills/engineering/implement/SKILL.md)
- [eng-code-review](../../skills/engineering/eng-code-review/SKILL.md)
- [eng-review-fix](../../skills/engineering/eng-review-fix/SKILL.md)
- [eng-validate](../../skills/engineering/eng-validate/SKILL.md)
- [improve-codebase-architecture](../../skills/pipeline/improve-codebase-architecture/SKILL.md)
- [eng-review-and-ship](../../skills/engineering/eng-review-and-ship/SKILL.md)
- [eng-release-ops-lifecycle](../../skills/engineering/eng-release-ops-lifecycle/SKILL.md)

</details>

<!-- usage -->
## 使用方式

使用 /pipe-ship <slug> 启动或恢复一个功能。默认交付本地改动和验证报告。只有明确选择交付或发布后才进入对应阶段。

规格、工单、报告与运行记录保存在 specs/<slug>/ 下。恢复时核实基线、分支、已有改动和测试结果。已经完成的外部操作先查实际状态。
