# Skill catalog

[Getting started](README.md) · [简体中文](CATALOG.zh-CN.md)

Choose a command for its usage notes. Manual entries require explicit selection.

## Discovery and planning

| Use when | Command | Invocation |
| --- | --- | --- |
| the scope, audience or constraints of a deliverable are unclear | [/prod-briefing-loop](docs/productivity/prod-briefing-loop.md) | Auto |
| a product brief needs user stories, priorities and acceptance criteria | [/prod-create-prd](docs/productivity/prod-create-prd.md) | Auto |
| a feature needs requirements, design and a verification checklist under specs/ | [/eng-spec](docs/engineering/eng-spec.md) | Auto |
| a proposed change needs explicit file boundaries and exclusions | [/eng-change-scope-funnel](docs/engineering/eng-change-scope-funnel.md) | Auto |
| an accepted engineering spec needs an ordered implementation plan | [/eng-plan](docs/engineering/eng-plan.md) | Auto |
| a standalone proposal needs a decision interview before implementation | [/grilling](docs/pipeline/grilling.md) | Auto |
| a discussion needs a specification for local review or an approved tracker | [/to-spec](docs/pipeline/to-spec.md) | Manual |
| a standalone spec needs independently testable tickets | [/to-tickets](docs/pipeline/to-tickets.md) | Manual |
| work spans several sessions and the user needs a dependency map | [/wayfinder](docs/pipeline/wayfinder.md) | Manual |
| existing issues need classification and tracker status updates | [/triage](docs/pipeline/triage.md) | Manual |
| a decision requires answers from several stakeholders | [/to-questionnaire](docs/productivity/to-questionnaire.md) | Manual |

## Implementation and debugging

| Use when | Command | Invocation |
| --- | --- | --- |
| a first look at a repository should identify entry points and conventions | [/eng-prime-context](docs/engineering/eng-prime-context.md) | Auto |
| a repository needs a map of dependencies, layers and coupling | [/eng-analyze-codebase](docs/engineering/eng-analyze-codebase.md) | Auto |
| a specific module needs a simpler interface and clearer responsibilities | [/codebase-design](docs/engineering/codebase-design.md) | Auto |
| ongoing implementation needs shared domain terminology and invariants | [/domain-modeling](docs/engineering/domain-modeling.md) | Auto |
| the user wants an architecture report with ranked improvement candidates | [/improve-codebase-architecture](docs/pipeline/improve-codebase-architecture.md) | Manual |
| an approved engineering plan is ready for bounded implementation | [/eng-execute](docs/engineering/eng-execute.md) | Auto |
| the user selects a standalone task or specific ticket for implementation | [/implement](docs/engineering/implement.md) | Manual |
| the user wants the full set of tickets attached to an approved spec implemented | [/implement-spec](docs/engineering/implement-spec.md) | Manual |
| a feature or fix needs a red, green and refactor cycle | [/tdd](docs/engineering/tdd.md) | Auto |
| a hard-to-reproduce defect requires systematic hypothesis testing | [/diagnosing-bugs](docs/engineering/diagnosing-bugs.md) | Auto |
| a reproducible bug or issue needs a documented cause before repair | [/eng-bugfix-rca](docs/engineering/eng-bugfix-rca.md) | Auto |
| a confirmed root cause needs a focused patch and regression test | [/eng-bugfix-implement](docs/engineering/eng-bugfix-implement.md) | Auto |
| a disposable experiment can resolve one design or technical uncertainty | [/prototype](docs/productivity/prototype.md) | Auto |

## Review and verification

| Use when | Command | Invocation |
| --- | --- | --- |
| a diff, commit range or repository needs review, including an explicit Ultracode deep review | [/eng-code-review](docs/engineering/eng-code-review.md) | Auto |
| confirmed findings or approved Ultracode IDs need scoped fixes | [/eng-review-fix](docs/engineering/eng-review-fix.md) | Auto |
| data integrity, partial writes or error recovery need review | [/eng-hardening-review](docs/engineering/eng-hardening-review.md) | Auto |
| a system needs a combined architecture, data flow and scenario assessment | [/eng-multidimensional-audit](docs/engineering/eng-multidimensional-audit.md) | Auto |
| a design review needs independent scrutiny of documented trust assumptions | [/eng-adversarial-audit](docs/engineering/eng-adversarial-audit.md) | Auto |
| a team requests a review against its documented security requirements | [/eng-security-audit](docs/engineering/eng-security-audit.md) | Auto |
| project checks or independent verification of review fixes are requested | [/eng-validate](docs/engineering/eng-validate.md) | Auto |
| completed work or numbered review fixes need an evidence-based verdict against acceptance criteria | [/eng-completion-gate](docs/engineering/eng-completion-gate.md) | Auto |
| an irreversible action requires scope confirmation and a recovery plan | [/eng-destructive-safety-gate](docs/engineering/eng-destructive-safety-gate.md) | Auto |

## Development workflows

| Use when | Command | Invocation |
| --- | --- | --- |
| the user needs help choosing a focused engineering command | [/eng-router](docs/engineering/eng-router.md) | Manual |
| a team needs a phased feature workflow with an approved plan and PR readiness report | [/eng-enterprise-lifecycle](docs/engineering/eng-enterprise-lifecycle.md) | Manual |
| the user needs a local release package, global checks and retrospective | [/pipeline](docs/pipeline/pipeline.md) | Manual |
| a feature needs a resumable workflow with a local handoff or explicitly authorized release | [/pipe-ship](docs/pipeline/pipe-ship.md) | Manual |
| an existing project needs scoped repairs, branch checks and an approved merge | [/pipe-harden](docs/pipeline/pipe-harden.md) | Manual |
| a team needs a read-only assessment before taking over a repository | [/eng-onboarding-audit-lifecycle](docs/engineering/eng-onboarding-audit-lifecycle.md) | Manual |
| a confirmed issue needs coordinated reproduction, repair and verification | [/eng-defect-lifecycle](docs/engineering/eng-defect-lifecycle.md) | Manual |
| a declared production incident requires an approved hotfix and postmortem | [/eng-hotfix-emergency-lifecycle](docs/engineering/eng-hotfix-emergency-lifecycle.md) | Manual |
| a broad refactor must preserve behavior across independently verified phases | [/eng-refactor-lifecycle](docs/engineering/eng-refactor-lifecycle.md) | Manual |
| the user wants iterative review and repair up to a verified local result | [/eng-review-and-fix](docs/engineering/eng-review-and-fix.md) | Manual |
| existing changes need review, repair and an explicitly authorized delivery | [/eng-review-and-ship](docs/engineering/eng-review-and-ship.md) | Manual |
| a production maintenance window needs rollout and recovery planning | [/eng-release-ops-lifecycle](docs/engineering/eng-release-ops-lifecycle.md) | Manual |

## Tools and operations

| Use when | Command | Invocation |
| --- | --- | --- |
| the user wants a pull request description with evidence and merge risks | [/pr](docs/pipeline/pr.md) | Auto |
| the user explicitly authorizes creating commits from reviewed changes | [/eng-git-commit](docs/engineering/eng-git-commit.md) | Manual |
| the user needs a branch readiness report or explicitly requests opening a PR | [/eng-git-pr](docs/engineering/eng-git-pr.md) | Manual |
| a Compose rollout needs replica health checks and recovery evidence | [/eng-docker-update](docs/engineering/eng-docker-update.md) | Manual |
| an approved firewall change needs a read-back against a trusted snapshot | [/eng-linux-security](docs/engineering/eng-linux-security.md) | Manual |
| a manual procedure, setup or migration needs a human-run Bash walkthrough | [/eng-wizard](docs/engineering/eng-wizard.md) | Manual |
| a repository needs its local development tools and workflow configured | [/prod-project-init](docs/productivity/prod-project-init.md) | Manual |
| the user requests setup of Pi Agent with a chosen provider | [/pi-setup](docs/engineering/pi-setup.md) | Manual |
| the project needs a Husky and lint-staged pre-commit workflow | [/setup-pre-commit](docs/engineering/setup-pre-commit.md) | Manual |
| the user requests an opt-in Claude Code guardrail for risky Git actions | [/git-guardrails-claude-code](docs/engineering/git-guardrails-claude-code.md) | Manual |
| a course using ai-hero-cli needs a new exercise directory | [/scaffold-exercises](docs/engineering/scaffold-exercises.md) | Auto |

## Interfaces and interaction

| Use when | Command | Invocation |
| --- | --- | --- |
| a standalone page or component needs a visual implementation within the current design system | [/frontend-design](docs/design/frontend-design.md) | Auto |
| a dense enterprise console needs a permissions-aware information architecture and work surfaces | [/ai-ui-enterprise-console](docs/design/ai-ui-enterprise-console.md) | Auto |
| a product decision needs user flows, layout alternatives or a testable prototype | [/vis-product-design](docs/design/vis-product-design.md) | Auto |
| a complete multi-section product website needs responsive implementation | [/vis-product-web](docs/design/vis-product-web.md) | Auto |
| a native-style application needs wireframes and platform-specific UI architecture | [/vis-modern-native-ui](docs/design/vis-modern-native-ui.md) | Auto |
| an interface needs Apple platform conventions and native interaction guidance | [/apple-design](docs/design/apple-design.md) | Auto |
| a personal brand site needs an Apple-inspired portfolio built from supplied content | [/vis-apple-portfolio](docs/design/vis-apple-portfolio.md) | Auto |
| the user specifically requests a dark amber glass landing page | [/vis-amber-glass](docs/design/vis-amber-glass.md) | Auto |
| a supplied interface reference needs layout and component analysis | [/vis-reverse-ui](docs/design/vis-reverse-ui.md) | Auto |
| an existing web interface needs a review against published accessibility and interaction guidance | [/web-design-guidelines](docs/design/web-design-guidelines.md) | Auto |
| a motion reference needs precise terminology before design or implementation | [/animation-vocabulary](docs/design/animation-vocabulary.md) | Auto |
| an existing interface needs a motion review, opportunities, audit, removal, interruption or performance fixes | [/improve-animations](docs/design/improve-animations.md) | Auto |

## Visuals and campaigns

| Use when | Command | Invocation |
| --- | --- | --- |
| a single offer needs a complete poster workflow from brief to visual output | [/pipe-poster](docs/pipeline/pipe-poster.md) | Manual |
| a campaign needs a confirmed audience, offer and core message | [/prod-ad-brief](docs/productivity/prod-ad-brief.md) | Auto |
| an approved advertising brief needs one visual direction and composition | [/vis-ad-style](docs/design/vis-ad-style.md) | Auto |
| an approved brief and visual style need final copy and placement | [/prod-ad-lexicon](docs/productivity/prod-ad-lexicon.md) | Auto |
| a supplied character reference needs an anime stylization brief | [/vis-anime-stylize](docs/design/vis-anime-stylize.md) | Auto |
| a supplied visual reference needs a structured 3D character design brief | [/vis-vtp-3d](docs/design/vis-vtp-3d.md) | Auto |
| a supplied video needs shot timing, framing and visual technique analysis | [/vis-reverse-video](docs/design/vis-reverse-video.md) | Auto |

## Writing and research

| Use when | Command | Invocation |
| --- | --- | --- |
| a writing project needs a confirmed brief and reviewed final deliverable | [/prod-content-delivery-lifecycle](docs/productivity/prod-content-delivery-lifecycle.md) | Manual |
| a writer needs exploratory fragments before settling on a structure | [/prod-writing-fragments](docs/productivity/prod-writing-fragments.md) | Manual |
| a writer has chosen fragments and needs a finished piece | [/prod-writing-shape](docs/productivity/prod-writing-shape.md) | Manual |
| a real conversation needs a tactful Chinese reply | [/prod-eq-reply](docs/productivity/prod-eq-reply.md) | Manual |
| a rough instruction needs a clear and executable prompt | [/prod-prompt-enhancer](docs/productivity/prod-prompt-enhancer.md) | Auto |
| search interest in an AI topic needs evidence and keyword prioritization | [/prod-mine-keywords](docs/productivity/prod-mine-keywords.md) | Auto |
| a factual question needs primary sources and a cited synthesis | [/research](docs/productivity/research.md) | Auto |
| a learner requests a sequence of lessons, exercises and learning records | [/teach](docs/productivity/teach.md) | Manual |
| the user asks for a clearer explanation of a previous answer | [/wait-what](docs/design/wait-what.md) | Manual |
| an agent-facing instruction document needs concise references and constraints | [/writing-for-agents](docs/productivity/writing-for-agents.md) | Auto |

## Collaboration and reflection

| Use when | Command | Invocation |
| --- | --- | --- |
| the user requests a map of planning and learning workflows | [/ask-matt](docs/design/ask-matt.md) | Manual |
| the user requests an explicit reasoning framework for a complex decision | [/cog-axiom](docs/design/cog-axiom.md) | Manual |
| another worker needs a handoff with decisions, blockers and next actions | [/handoff](docs/pipeline/handoff.md) | Manual |
| a continuing session needs a short checkpoint to fit its context window | [/prod-compress-context](docs/productivity/prod-compress-context.md) | Manual |
| the user explicitly requests an archive of the current session | [/prod-export-session](docs/productivity/prod-export-session.md) | Manual |
| a completed implementation needs a record of plan deviations and verification evidence | [/prod-execution-report](docs/productivity/prod-execution-report.md) | Auto |
| the user wants to revise the development process after delivery | [/prod-system-review](docs/productivity/prod-system-review.md) | Manual |
| a finished work session needs a retrospective on recurring friction | [/retro](docs/productivity/retro.md) | Manual |
| authorized source material needs to become a reusable skill | [/pipe-distill](docs/pipeline/pipe-distill.md) | Manual |
