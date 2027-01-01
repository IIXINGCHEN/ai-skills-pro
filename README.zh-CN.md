# AI Skills Pro

> 按任务选择技能，或安装带依赖的完整工作流。当前候选版本 **2.5.0-rc.1** 包含 **94 个技能**，分为 9 类，50 个允许自动调用，44 个需要手动选择。

[全部任务](CATALOG.zh-CN.md) · [English](README.md) · [更新与迁移](CHANGELOG.md)

## 选择入口

| 目标 | 技能 | 交付结果 |
| --- | --- | --- |
| 看懂一个项目 | [eng-prime-context](docs/engineering/eng-prime-context.md) | 项目入口、约定与关键路径 |
| 审查当前改动或指定提交区间 | [eng-code-review](docs/engineering/eng-code-review.md) | 带文件位置的审查结果 |
| 推敲方案 | [grilling](docs/pipeline/grilling.md) | 已确认的目标、约束与待决事项 |
| 验证并打包 | [pipeline](docs/pipeline/pipeline.md) | 本地交付包与复盘 |
| 分阶段开发功能 | [pipe-ship](docs/pipeline/pipe-ship.md) | 默认交付已验证的本地改动，支持断点续跑 |
| 设计页面或组件 | [frontend-design](docs/design/frontend-design.md) | 符合项目约定的界面实现 |
| 调研并核实资料 | [research](docs/productivity/research.md) | 带来源的结论，按需保存文件 |

## 安装前准备

使用 Git 获取源码。在技能库根目录运行安装和维护命令。已有本地副本时，直接进入对应目录。

~~~sh
git clone https://github.com/IIXINGCHEN/ai-skills-pro.git
cd ai-skills-pro
~~~

- 本地链接安装器使用 Node.js，建议采用 CI 在 Linux 和 Windows 上验证的 Node.js 22。
- 新建 `pipe-ship` 任务和运行回归测试都需要 Bash。Windows 用户可安装 Git for Windows，并在 Git Bash 中执行下文的 Shell 命令。
- 同一个宿主选一种安装方式，避免同时加载链接和插件。首次使用 Codex 可先试单个 `research` 技能。

## Codex 本地链接

先预览目标，再安装。第二条命令只在预览结果符合预期时执行。

~~~sh
node scripts/link-skills.mjs --skill research --target "$HOME/.agents/skills" --dry-run
node scripts/link-skills.mjs --skill research --target "$HOME/.agents/skills"
~~~

重新打开目标项目的 Codex 会话，输入 `$` 并搜索 `research`。选择列表中的实际名称，例如 `$ai-skills-pro:research` 或 `$research`，再输入“查阅官方文档，说明这个项目使用的 Node.js 版本是否仍受支持，并附来源”。

### 工作流与冲突处理

`pipe-ship` 连同依赖共 23 个入口。以下命令只预览，确认后去掉 `--dry-run` 执行安装。

~~~sh
node scripts/link-skills.mjs --skill pipe-ship --target "$HOME/.agents/skills" --dry-run
~~~

- 重复 `--skill` 可选择多个入口，省略它会选择全部技能。重复 `--target` 可指定多个目录，省略它会同时使用 `~/.agents/skills` 和 `~/.claude/skills`。`scripts/link-skills.sh` 和 `scripts/link-skills.ps1` 接受相同参数。
- `current` 表示同源链接可复用。`conflicts` 表示目标已被其他内容占用。预检发现冲突时整批停止，退出码为 1。写入阶段遇到文件系统错误可能留下已创建的链接，排除原因后可重试。
- 例如，若用户目录已有自定义 `research`，可从技能库根目录改用下面的命令预览另一个项目的技能目录。将 `PROJECT_DIR` 设为目标项目的绝对路径，确认该项目会加载对应目录后再安装。

~~~sh
node scripts/link-skills.mjs --skill research --target "${PROJECT_DIR:?Set PROJECT_DIR}/.agents/skills" --dry-run
~~~

## Claude Code 插件

安装 Claude Code CLI 后，在技能库根目录添加本地插件市场。此方式安装整个技能库。

~~~sh
claude plugin validate .
claude plugin marketplace add ./
claude plugin install ai-skills-pro@ai-skills-pro-marketplace
claude plugin list
~~~

确认列表中插件已启用。在目标项目重新打开 Claude Code，输入 `/ai-skills-pro:research` 加上调研问题。需要分阶段开发时，使用 `/ai-skills-pro:pipe-ship feature-name`，将 `feature-name` 替换为本次任务的短名称。

## Ultracode 深度审查

通过现有技能选择深度模式。下列示例是发给宿主的三次独立请求，编号仅作示例。Claude Code 使用 `/` 前缀；Codex 使用 `$` 调用技能并在请求中写明参数。

~~~text
/eng-code-review --profile ultracode --scope repo
/eng-review-fix R1-P1-1 R1-P2-1
/eng-validate --verify-review
~~~

先只读审查，再根据同一报告明确授权修复编号，最后独立核对证据。批量修复默认排除 P5 和 P6。二次修复需要重新授权。按需安装完整流程时选择 `--skill eng-review-and-fix`。详见[修复和恢复](docs/engineering/eng-review-fix.md)。

## 运行和恢复

一次选择一个主流程。默认串行执行，独立任务可在宿主支持时并行。`pipe-ship` 在目标项目的 `specs/<slug>/RUN.md` 记录进度。恢复时使用相同名称，先核对分支、改动和验证记录。提交、推送、创建 PR、合并和生产变更分别需要明确授权。

## 升级与卸载

在 Git 克隆的技能库中确认工作区干净，再更新源码。先核对[旧命令迁移表](CHANGELOG.md)，尤其是已合并的工作流入口。

~~~sh
git pull --ff-only
~~~

**本地链接**指向源码目录，请保留该目录。升级后重新预览并执行原安装命令，补齐新增依赖。卸载时在安装目标中逐个核对链接类型和指向，只移除指向本仓库的符号链接或 Windows 目录联接。保留普通目录和其他工作流仍在使用的依赖。

**Claude Code 插件**需要保留本地市场目录。拉取源码后刷新市场和插件。直接从本地目录读取时，Claude Code 可能提示已是最新版本。重开会话或执行 `/reload-plugins` 即可加载更新。

~~~sh
claude plugin marketplace update ai-skills-pro-marketplace
claude plugin update ai-skills-pro@ai-skills-pro-marketplace
~~~

卸载插件时可保留数据。仅在不再使用该本地市场时执行第二条命令。

~~~sh
claude plugin uninstall ai-skills-pro@ai-skills-pro-marketplace --keep-data
claude plugin marketplace remove ai-skills-pro-marketplace
~~~

## 维护与验证

在 [catalog.json](catalog.json) 维护任务分类、触发场景、手动权限和依赖。新增技能同时注册到 [package.json](package.json) 与 [插件清单](.claude-plugin/plugin.json)，并维护执行说明和配套文档。`sync` 会写入生成内容，`check` 检查同步状态、结构和回归测试。

~~~sh
npm run sync
npm run check
~~~

[许可证](LICENSE) · [第三方声明](THIRD_PARTY_NOTICES.md)
