# Skill 路由表

## 调用规则

用户选择 `pipeline` 后，按当前阶段读取对应技能说明，沿用本次任务范围。手动入口只作为已选流程的步骤说明，遇到缺少技能、工具限制或额外写入权限时停在当前步骤。独立调用时以技能自身的入口声明为准。

表中 `skill:` 前缀标记依赖，调用时取冒号后的技能名。

## Stage 路由

| Stage | 主 skill | 辅 skill / 说明 |
|---|---|---|
| S0 问题提出 | `skill:ask-matt` 分流 → `skill:research` | 手动等价初始化（每个 repo 一次）：issue tracker 选本地文件、工单分类标签、GLOSSARY/ADR 路径；超大问题先 `skill:wayfinder` 画决策地图 |
| S1 需求锐化 | `skill:grilling` | `skill:domain-modeling`（GLOSSARY / ADR 的方法） |
| S2 规格 | `skill:to-spec` | `skill:research`（事实核查，只认一手来源） |
| S3 分解 | `skill:to-tickets` | 超大工作先 `skill:wayfinder` |
| S4 原型 | UI 设计子流水线（见下） | 纯后端 / 纯逻辑类可声明跳过并记录原因 |
| S5 实现 | 单任务 `skill:implement`，整份规格 `skill:implement-spec` | 先测试后代码 |
| S6 审计 | `skill:eng-code-review`（标准＋规格双轴）＋ audit-checks | UI 项目加 `skill:web-design-guidelines`、`skill:improve-animations` |
| S7 测试 | 回归（单元＋集成＋e2e） | 失败 → `skill:diagnosing-bugs` 诊断 → 回 S5 |
| S8 全局审计 | `skill:eng-code-review` 全量 ＋ audit-checks ＋ production-bar | UI 项目加 `skill:web-design-guidelines`；可选 `skill:improve-codebase-architecture`（架构可视化审计报告） |
| S9 全局测试 | 干净环境全量回归 | 失败 → `skill:diagnosing-bugs` → 打回 S5 |
| S10 发布 | 打包＋SHA-256＋版本一致性校验 | `pr` skill 不适用（不提交仓库） |
| S11 复盘 | `skill:retro` | 超长任务加 `skill:handoff` 交接 |

## S4 UI 设计子流水线

按顺序走，每一步的输出是下一步的输入：

1. **`skill:prototype`**：搭可交互原型骨架，先验证状态机和逻辑对不对。
2. **`skill:frontend-design`**：定美学方向（去模板化，不做平庸后台风）。
3. **`skill:vis-product-design`**：落 token 与组件规范：配色 / 字体 / 间距 / 圆角。
4. **`skill:web-design-guidelines`**：精修对照：排版、间距、动效细节按 Web 界面指南逐项过。
5. **`skill:apple-design`**：动效语言（按压缩放 .97、ease-out、<300ms、reduced-motion）。
6. **`skill:improve-animations`** ＋ **`skill:web-design-guidelines`**：审查挑刺（动效使用只读 review 模式，核对无障碍要求）。
7. **用户亲口确认方向**：确认前不许动实现代码。

动效术语和局部改进按用户需求单独选择。

## 说明

- 本表只管"用什么 skill"，不管"做到什么算过", 门禁标准在 `stage-gates.md`。
- 缺少必要技能时列出缺项并暂停当前阶段。
- git-guardrails-claude-code：仅当项目使用 git 时可选启用；默认本地流程不 commit、不 push，不适用，不做门禁。
