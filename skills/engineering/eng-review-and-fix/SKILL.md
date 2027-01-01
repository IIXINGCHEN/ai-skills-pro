---
name: eng-review-and-fix
description: "Use when the user wants iterative review and repair up to a verified local result. 循环审查修复。"
disable-model-invocation: true
---

# Review and repair local changes

For an explicit --profile ultracode request, use the [numbered review handoff](../eng-code-review/references/workflow-handoff.md) at the review stage.

Confirm the review boundary and the requested fixes. Use a local report in the agreed project location. Preserve existing work. Keep commits, push, publication and deployment outside this workflow.

1. Inspect the current diff using [eng-code-review](../eng-code-review/SKILL.md). Give each finding a location, severity and reproduction or verification method.
2. Apply in-scope findings with [eng-review-fix](../eng-review-fix/SKILL.md). Keep a single shared limit of three unsuccessful repair rounds per failure across delegated steps. Stop early when blocked or when further work needs a scope decision.
3. Run [eng-validate](../eng-validate/SKILL.md) on the candidate, including a clean first review. Recheck changed paths, widening review when shared behavior changes. Close after a clean review with passing required checks. Avoid repeating unchanged checks without a reason.
4. On resume compare the saved scope, tree and test evidence to the current state. Repeat invalidated checks and keep prior findings visible.

## Completion

Record each finding as resolved with evidence, deferred by explicit decision, or disproved by a reproducible check. Report [ALL RESOLVED] only when every required check passes and all findings are resolved or disproved. Report [PARTIAL] for accepted deferrals and [BLOCKED] for missing or failing mandatory checks. Include actual commands and any unverified paths. Use [eng-completion-gate](../eng-completion-gate/SKILL.md) when a delivery verdict is requested; a local repair summary does not grant release approval.
