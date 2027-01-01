# AI Skills Pro

> 按任务选择工程、设计和写作技能。单项工作可以独立调用，涉及多个阶段时可按工作流安装所需技能。

[全部任务](CATALOG.zh-CN.md) · [English](README.md) · [更新记录](CHANGELOG.md)

## 从哪里开始

| 目标 | 入口 | 结束位置 |
| --- | --- | --- |
| 看懂一个项目 | [eng-prime-context](docs/engineering/eng-prime-context.md) | 入口、约定与关键路径 |
| 审查当前改动或指定提交区间 | [eng-code-review](docs/engineering/eng-code-review.md) | 带文件位置的审查结果 |
| 推敲方案 | [grilling](docs/pipeline/grilling.md) | 已确认的决策 |
| 验证并打包 | [pipeline](docs/pipeline/pipeline.md) | 本地交付包与复盘 |
| 本地开发或分阶段交付功能 | [pipe-ship](docs/pipeline/pipe-ship.md) | 按授权交付，进度记录在 RUN.md |
| 设计页面或组件 | [frontend-design](docs/design/frontend-design.md) | 符合项目约定的界面实现 |
| 调研并核实资料 | [research](docs/productivity/research.md) | 可追溯来源的结论 |

一次选择一个主流程。手动技能由用户选定，阶段说明沿用当前授权范围。提交、推送、合并和生产变更分别确认。恢复任务时先核对原记录、分支与产物。

## 本地链接

Codex 和 Claude Code 以宿主显示的技能名为准。目录使用短名，宿主可能添加 `ai-skills-pro:` 前缀。调用前先确认当前宿主已加载目标技能。多阶段任务默认串行执行，仅在宿主支持且任务相互独立时并行。切换宿主后按工作目录中的工单、运行记录和验证结果恢复任务。

使用 Node.js 20 或更高版本。在项目根目录预览，再执行需要的安装命令。

~~~sh
node scripts/link-skills.mjs --skill pipe-ship --dry-run
node scripts/link-skills.mjs --skill pipe-ship
~~~

- 重复使用 `--skill` 选择多个入口。安装器自动补齐声明的依赖，省略该参数会选择全部技能。
- 默认目标为 `~/.agents/skills` 和 `~/.claude/skills`。用 `--target <目录>` 指定一个或多个目标。PowerShell 和 Bash 包装脚本接受同样的参数。
- 预检遇到同名文件、目录或外部链接时整批停止，退出码为 1。已有同源链接可复用。写入阶段遇到文件系统错误时保留已创建的链接，排除原因后可重试。
- 链接依赖本地源码位置。跨技能引用从技能真实目录解析，扁平目录下可按技能名称找到相邻入口。

## Claude Code 插件

希望使用带命名空间的命令时，选择插件安装。已在同一宿主使用本地链接时，重复安装会出现两套入口。

~~~sh
claude plugin validate .
claude plugin marketplace add ./
claude plugin install ai-skills-pro@ai-skills-pro-marketplace
~~~

例如在 Claude Code 中输入 `/ai-skills-pro:pipe-ship feature-name`。

## 维护与验证

在 [catalog.json](catalog.json) 维护任务分组、触发场景、手动权限和直接依赖。新增技能同时注册到 package.json 和插件清单，保留技能正文和独立使用说明。运行以下命令同步目录并执行回归测试。Windows 测试使用 Git for Windows 的 Bash。

~~~sh
npm run sync
npm run check
~~~

[许可证](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.md)
