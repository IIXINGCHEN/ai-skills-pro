# 技能目录

[使用说明](README.zh-CN.md) · [English](CATALOG.md)

点击命令查看用法。手动入口需要明确选择，自动入口也可按名称调用。

## 需求与规划

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| 需求简报 | [/prod-briefing-loop](docs/productivity/prod-briefing-loop.md) | 自动 |
| 产品需求文档 | [/prod-create-prd](docs/productivity/prod-create-prd.md) | 自动 |
| 工程规格 | [/eng-spec](docs/engineering/eng-spec.md) | 自动 |
| 改动范围 | [/eng-change-scope-funnel](docs/engineering/eng-change-scope-funnel.md) | 自动 |
| 实施计划 | [/eng-plan](docs/engineering/eng-plan.md) | 自动 |
| 方案推敲 | [/grilling](docs/pipeline/grilling.md) | 自动 |
| 讨论转规格 | [/to-spec](docs/pipeline/to-spec.md) | 手动 |
| 规格拆单 | [/to-tickets](docs/pipeline/to-tickets.md) | 手动 |
| 复杂任务地图 | [/wayfinder](docs/pipeline/wayfinder.md) | 手动 |
| 工单分流 | [/triage](docs/pipeline/triage.md) | 手动 |
| 协作问卷 | [/to-questionnaire](docs/productivity/to-questionnaire.md) | 手动 |

## 代码与调试

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| 项目速览 | [/eng-prime-context](docs/engineering/eng-prime-context.md) | 自动 |
| 架构梳理 | [/eng-analyze-codebase](docs/engineering/eng-analyze-codebase.md) | 自动 |
| 模块边界 | [/codebase-design](docs/engineering/codebase-design.md) | 自动 |
| 领域术语 | [/domain-modeling](docs/engineering/domain-modeling.md) | 自动 |
| 架构改进建议 | [/improve-codebase-architecture](docs/pipeline/improve-codebase-architecture.md) | 手动 |
| 按计划开发 | [/eng-execute](docs/engineering/eng-execute.md) | 自动 |
| 单项实现 | [/implement](docs/engineering/implement.md) | 手动 |
| 整份规格实施 | [/implement-spec](docs/engineering/implement-spec.md) | 手动 |
| 测试驱动开发 | [/tdd](docs/engineering/tdd.md) | 自动 |
| 疑难排查 | [/diagnosing-bugs](docs/engineering/diagnosing-bugs.md) | 自动 |
| 根因报告 | [/eng-bugfix-rca](docs/engineering/eng-bugfix-rca.md) | 自动 |
| 定向修复 | [/eng-bugfix-implement](docs/engineering/eng-bugfix-implement.md) | 自动 |
| 可行性原型 | [/prototype](docs/productivity/prototype.md) | 自动 |

## 审查与验证

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| 通用代码审查 | [/eng-code-review](docs/engineering/eng-code-review.md) | 自动 |
| 审查项修复 | [/eng-review-fix](docs/engineering/eng-review-fix.md) | 自动 |
| 异常与一致性检查 | [/eng-hardening-review](docs/engineering/eng-hardening-review.md) | 自动 |
| 架构与流程评估 | [/eng-multidimensional-audit](docs/engineering/eng-multidimensional-audit.md) | 自动 |
| 设计假设复核 | [/eng-adversarial-audit](docs/engineering/eng-adversarial-audit.md) | 自动 |
| 安全规范复核 | [/eng-security-audit](docs/engineering/eng-security-audit.md) | 自动 |
| 项目验证 | [/eng-validate](docs/engineering/eng-validate.md) | 自动 |
| 交付验收 | [/eng-completion-gate](docs/engineering/eng-completion-gate.md) | 自动 |
| 高影响操作确认 | [/eng-destructive-safety-gate](docs/engineering/eng-destructive-safety-gate.md) | 自动 |

## 开发工作流

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| 工程任务导航 | [/eng-router](docs/engineering/eng-router.md) | 手动 |
| 规格驱动交付 | [/eng-enterprise-lifecycle](docs/engineering/eng-enterprise-lifecycle.md) | 手动 |
| 本地打包交付 | [/pipeline](docs/pipeline/pipeline.md) | 手动 |
| 功能开发与交付 | [/pipe-ship](docs/pipeline/pipe-ship.md) | 手动 |
| 存量项目整治 | [/pipe-harden](docs/pipeline/pipe-harden.md) | 手动 |
| 只读接手评估 | [/eng-onboarding-audit-lifecycle](docs/engineering/eng-onboarding-audit-lifecycle.md) | 手动 |
| 缺陷处理 | [/eng-defect-lifecycle](docs/engineering/eng-defect-lifecycle.md) | 手动 |
| 紧急修复 | [/eng-hotfix-emergency-lifecycle](docs/engineering/eng-hotfix-emergency-lifecycle.md) | 手动 |
| 渐进重构 | [/eng-refactor-lifecycle](docs/engineering/eng-refactor-lifecycle.md) | 手动 |
| 循环审查修复 | [/eng-review-and-fix](docs/engineering/eng-review-and-fix.md) | 手动 |
| 审查后交付 | [/eng-review-and-ship](docs/engineering/eng-review-and-ship.md) | 手动 |
| 发布窗口 | [/eng-release-ops-lifecycle](docs/engineering/eng-release-ops-lifecycle.md) | 手动 |

## 工具与运维

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| PR 正文 | [/pr](docs/pipeline/pr.md) | 自动 |
| 原子提交 | [/eng-git-commit](docs/engineering/eng-git-commit.md) | 手动 |
| PR 准备与提交 | [/eng-git-pr](docs/engineering/eng-git-pr.md) | 手动 |
| 容器更新 | [/eng-docker-update](docs/engineering/eng-docker-update.md) | 手动 |
| 防火墙策略核对 | [/eng-linux-security](docs/engineering/eng-linux-security.md) | 手动 |
| 操作与配置向导 | [/eng-wizard](docs/engineering/eng-wizard.md) | 手动 |
| 项目环境初始化 | [/prod-project-init](docs/productivity/prod-project-init.md) | 手动 |
| Pi 配置 | [/pi-setup](docs/engineering/pi-setup.md) | 手动 |
| 提交前检查 | [/setup-pre-commit](docs/engineering/setup-pre-commit.md) | 手动 |
| Git 操作提醒 | [/git-guardrails-claude-code](docs/engineering/git-guardrails-claude-code.md) | 手动 |
| 课程练习脚手架 | [/scaffold-exercises](docs/engineering/scaffold-exercises.md) | 自动 |

## 界面与交互

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| 页面与组件 | [/frontend-design](docs/design/frontend-design.md) | 自动 |
| 企业管理后台 | [/ai-ui-enterprise-console](docs/design/ai-ui-enterprise-console.md) | 自动 |
| 产品交互方案 | [/vis-product-design](docs/design/vis-product-design.md) | 自动 |
| 响应式产品站 | [/vis-product-web](docs/design/vis-product-web.md) | 自动 |
| 原生应用布局 | [/vis-modern-native-ui](docs/design/vis-modern-native-ui.md) | 自动 |
| Apple 平台规范 | [/apple-design](docs/design/apple-design.md) | 自动 |
| 个人作品集 | [/vis-apple-portfolio](docs/design/vis-apple-portfolio.md) | 自动 |
| 琥珀玻璃落地页 | [/vis-amber-glass](docs/design/vis-amber-glass.md) | 自动 |
| 参考界面分析 | [/vis-reverse-ui](docs/design/vis-reverse-ui.md) | 自动 |
| 界面规范检查 | [/web-design-guidelines](docs/design/web-design-guidelines.md) | 自动 |
| 动效术语 | [/animation-vocabulary](docs/design/animation-vocabulary.md) | 自动 |
| 动效评审与改进 | [/improve-animations](docs/design/improve-animations.md) | 自动 |

## 视觉与广告

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| 广告海报制作 | [/pipe-poster](docs/pipeline/pipe-poster.md) | 手动 |
| 广告卖点 | [/prod-ad-brief](docs/productivity/prod-ad-brief.md) | 自动 |
| 广告视觉方向 | [/vis-ad-style](docs/design/vis-ad-style.md) | 自动 |
| 海报文案 | [/prod-ad-lexicon](docs/productivity/prod-ad-lexicon.md) | 自动 |
| 动漫风格转译 | [/vis-anime-stylize](docs/design/vis-anime-stylize.md) | 自动 |
| 三维角色转译 | [/vis-vtp-3d](docs/design/vis-vtp-3d.md) | 自动 |
| 视频镜头分析 | [/vis-reverse-video](docs/design/vis-reverse-video.md) | 自动 |

## 写作与研究

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| 内容交付 | [/prod-content-delivery-lifecycle](docs/productivity/prod-content-delivery-lifecycle.md) | 手动 |
| 素材发掘 | [/prod-writing-fragments](docs/productivity/prod-writing-fragments.md) | 手动 |
| 文章成型 | [/prod-writing-shape](docs/productivity/prod-writing-shape.md) | 手动 |
| 沟通回复 | [/prod-eq-reply](docs/productivity/prod-eq-reply.md) | 手动 |
| 提示词改写 | [/prod-prompt-enhancer](docs/productivity/prod-prompt-enhancer.md) | 自动 |
| 关键词调研 | [/prod-mine-keywords](docs/productivity/prod-mine-keywords.md) | 自动 |
| 资料研究 | [/research](docs/productivity/research.md) | 自动 |
| 分阶段教学 | [/teach](docs/productivity/teach.md) | 手动 |
| 换个方式解释 | [/wait-what](docs/design/wait-what.md) | 手动 |
| 智能体文档 | [/writing-for-agents](docs/productivity/writing-for-agents.md) | 自动 |

## 协作与复盘

| 任务 | 命令 | 调用 |
| --- | --- | --- |
| 任务路径选择 | [/ask-matt](docs/design/ask-matt.md) | 手动 |
| 决策框架 | [/cog-axiom](docs/design/cog-axiom.md) | 手动 |
| 任务交接 | [/handoff](docs/pipeline/handoff.md) | 手动 |
| 上下文压缩 | [/prod-compress-context](docs/productivity/prod-compress-context.md) | 手动 |
| 会话导出 | [/prod-export-session](docs/productivity/prod-export-session.md) | 手动 |
| 实施报告 | [/prod-execution-report](docs/productivity/prod-execution-report.md) | 自动 |
| 流程改进 | [/prod-system-review](docs/productivity/prod-system-review.md) | 手动 |
| 会话复盘 | [/retro](docs/productivity/retro.md) | 手动 |
| 方法提炼 | [/pipe-distill](docs/pipeline/pipe-distill.md) | 手动 |
