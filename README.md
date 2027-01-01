# AI Skills Pro

> Choose a skill by task, or install a workflow together with the stages it needs.

[Skill catalog](CATALOG.md) · [简体中文](README.zh-CN.md) · [Changes](CHANGELOG.md)

## Choose a starting point

| Task | Command | Result |
| --- | --- | --- |
| Get oriented | [eng-prime-context](docs/engineering/eng-prime-context.md) | Key entry points and conventions |
| Review current changes or a commit range | [eng-code-review](docs/engineering/eng-code-review.md) | Findings with source locations |
| Build a local release | [pipeline](docs/pipeline/pipeline.md) | Verified package and retrospective |
| Deliver a feature in stages | [pipe-ship](docs/pipeline/pipe-ship.md) | Resumable run with explicit delivery approval |
| Build a page | [frontend-design](docs/design/frontend-design.md) | UI consistent with project conventions |
| Check sources | [research](docs/productivity/research.md) | Findings with citations |

Choose one primary workflow. Manual entries require explicit selection. Preserve approval boundaries for commits, push, merge and production changes. Verify the recorded branch and artifacts before resuming.

## Local links

Use the names exposed by Codex or Claude Code. The catalog uses short names and the host may add the ai-skills-pro: prefix. Run stages serially by default. Resume from recorded decisions, artifacts and fresh verification when moving between hosts.

Use Node.js 20+ from the project root.

~~~sh
node scripts/link-skills.mjs --skill pipe-ship --dry-run
node scripts/link-skills.mjs --skill pipe-ship
~~~

Repeat --skill to select more entries. Omitting it selects the full library. Dependencies are included automatically. Use --target to replace the default destinations ~/.agents/skills and ~/.claude/skills. The Bash and PowerShell wrappers accept the same options.

The installer checks all targets before creating links. Conflicts stop the batch with exit code 1. Matching links are reusable. After a filesystem error, fix the cause and retry. Keep the linked source directory in place.

## Claude Code plugin

For namespaced commands, choose the plugin installation method. Using both methods in one host can create duplicate entries.

~~~sh
claude plugin validate .
claude plugin marketplace add ./
claude plugin install ai-skills-pro@ai-skills-pro-marketplace
~~~

Run /ai-skills-pro:pipe-ship feature-name in Claude Code.

## Maintenance

Edit [catalog.json](catalog.json) for task groups, triggers, invocation policy and direct dependencies. Register new paths in the package and plugin manifests. Maintain the skill body and companion usage notes. Tests require Bash, provided by Git for Windows on Windows.

~~~sh
npm run sync
npm run check
~~~

[License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
