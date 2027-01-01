# AI Skills Pro

> Choose a skill for one task or install a workflow with its dependencies. Release candidate **2.5.0-rc.1** includes **94 skills** across 9 categories. Hosts may invoke 50 automatically. The other 44 require manual selection.

[Skill catalog](CATALOG.md) · [简体中文](README.zh-CN.md) · [Changes and migration](CHANGELOG.md)

## Choose a starting point

| Task | Skill | Result |
| --- | --- | --- |
| Get oriented | [eng-prime-context](docs/engineering/eng-prime-context.md) | Entry points, conventions and key paths |
| Review changes or a commit range | [eng-code-review](docs/engineering/eng-code-review.md) | Findings with source locations |
| Refine a plan | [grilling](docs/pipeline/grilling.md) | Agreed goals, constraints and open decisions |
| Verify and package | [pipeline](docs/pipeline/pipeline.md) | Local release package and retrospective |
| Develop a feature in stages | [pipe-ship](docs/pipeline/pipe-ship.md) | A resumable workflow with verified local changes by default |
| Design a page or component | [frontend-design](docs/design/frontend-design.md) | UI consistent with project conventions |
| Research a question | [research](docs/productivity/research.md) | Cited findings, saved to a file on request |

## Prerequisites

Clone the repository with Git. Run installation and maintenance commands from the library root. If you already have a local copy, open its directory.

~~~sh
git clone https://github.com/IIXINGCHEN/ai-skills-pro.git
cd ai-skills-pro
~~~

- The link installer uses Node.js. We recommend Node.js 22, the version tested in CI on Linux and Windows.
- Starting a new `pipe-ship` run and running the regression tests both require Bash. On Windows, install Git for Windows and run the shell examples in Git Bash.
- Choose one installation method per host to avoid duplicate entries. For a first run in Codex, try `research` on its own.

## Codex local links

Preview the target first. Run the second command only if the plan matches what you want to install.

~~~sh
node scripts/link-skills.mjs --skill research --target "$HOME/.agents/skills" --dry-run
node scripts/link-skills.mjs --skill research --target "$HOME/.agents/skills"
~~~

Open a new Codex session in the project you want to work on. Type `$` and search for `research`. Select the name shown by your host, such as `$ai-skills-pro:research` or `$research`. Try asking “Check the official documentation and cite whether this project's Node.js version is still supported.”

### Workflows and conflicts

`pipe-ship` includes 23 entries counting its dependencies. The command below previews the selection. Remove `--dry-run` to install it after review.

~~~sh
node scripts/link-skills.mjs --skill pipe-ship --target "$HOME/.agents/skills" --dry-run
~~~

- Repeat `--skill` to select several entries. Omitting it selects the entire library. Repeat `--target` for multiple directories. Omitting it targets both `~/.agents/skills` and `~/.claude/skills`. The `scripts/link-skills.sh` and `scripts/link-skills.ps1` wrappers accept the same options.
- `current` means a matching link can be reused. `conflicts` means another entry occupies that path. A preflight conflict stops the whole batch with exit code 1. A filesystem error during installation can leave earlier links in place. Resolve the cause and retry.
- If you already have a custom `research` in your user directory, preview a project-specific destination instead. Set `PROJECT_DIR` to the absolute project path. Run this from the library root and confirm your host loads that project's skills directory before installing.

~~~sh
node scripts/link-skills.mjs --skill research --target "${PROJECT_DIR:?Set PROJECT_DIR}/.agents/skills" --dry-run
~~~

## Claude Code plugin

Install the Claude Code CLI, then add the local marketplace from the library root. This installs the entire library.

~~~sh
claude plugin validate .
claude plugin marketplace add ./
claude plugin install ai-skills-pro@ai-skills-pro-marketplace
claude plugin list
~~~

Confirm the plugin is enabled. Reopen Claude Code in your target project and type `/ai-skills-pro:research` followed by your question. For staged development, run `/ai-skills-pro:pipe-ship feature-name` with a short name for your feature.

## Ultracode review

Use the existing entries for a deep review. These are three separate requests to the host. Replace the example IDs. Claude Code uses the `/` prefix; in Codex invoke the skill with `$` and include the arguments in your request.

~~~text
/eng-code-review --profile ultracode --scope repo
/eng-review-fix R1-P1-1 R1-P2-1
/eng-validate --verify-review
~~~

Start read-only, approve specific findings from the same report, then verify the changes. Bulk fixes exclude P5 and P6 by default. A second fix needs fresh approval. Install the full flow with `--skill eng-review-and-fix`. See [fix and recovery](docs/engineering/eng-review-fix.md).

## Running and resuming

Select one primary workflow. Run steps serially by default. Independent tasks can run in parallel when the host supports it. `pipe-ship` records progress in `specs/<slug>/RUN.md` in the target project. Resume with the same name after checking the branch, changes and verification records. Commits, pushes, opening PRs, merges and production changes each require explicit approval.

## Updates and removal

Check the [command migration table](CHANGELOG.md) for retired entries. With a clean working tree, update the Git clone from the library root.

~~~sh
git pull --ff-only
~~~

**Local links** point at the source directory. Keep it in place. Preview and rerun the original installer after updating to pick up new dependencies. To uninstall, inspect each link's type and destination. Remove only symlinks or Windows junctions pointing to this library. Preserve ordinary directories and dependencies shared with other workflows.

**Claude Code plugin** users should keep the local marketplace directory in place. Refresh the marketplace and plugin after pulling. When Claude Code reads directly from the local folder, it may report that the plugin is already current. Start a new session or run `/reload-plugins` to load the changes.

~~~sh
claude plugin marketplace update ai-skills-pro-marketplace
claude plugin update ai-skills-pro@ai-skills-pro-marketplace
~~~

To uninstall and retain plugin data, run the first command. Remove the local marketplace only if you no longer need it.

~~~sh
claude plugin uninstall ai-skills-pro@ai-skills-pro-marketplace --keep-data
claude plugin marketplace remove ai-skills-pro-marketplace
~~~

## Maintenance and verification

Maintain task groups, triggers, invocation policies and dependencies in [catalog.json](catalog.json). Register new paths in [package.json](package.json) and the [plugin manifest](.claude-plugin/plugin.json). Maintain the instructions and usage notes. `sync` writes generated content. `check` verifies synchronization, structure and regression tests.

~~~sh
npm run sync
npm run check
~~~

[License](LICENSE) · [Third-party notices](THIRD_PARTY_NOTICES.md)
