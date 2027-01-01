---
name: eng-review-and-ship
description: "Use when existing changes need review, repair and an explicitly authorized delivery. 审查后交付。"
disable-model-invocation: true
---

# Review and deliver

For an explicit --profile ultracode request, use the [numbered review handoff](../eng-code-review/references/workflow-handoff.md) at the review stage.

## Scope and recovery

Identify the repository, target branch, requested outcome and reviewed baseline. Record the branch, head SHA, scope, checks, fixes and pending action in the project run record. Use an existing run directory or specs/<feature>/reports/. Resume after comparing the current tree and remote state with that record. A changed revision invalidates the earlier verdict and delivery approval.

## Review and validation

1. Use [eng-code-review](../eng-code-review/SKILL.md) against the actual staged, working or branch diff. Reuse a current review only when its scope, revision and acceptance criteria still match. Archive findings and supporting evidence.
2. Apply confirmed in-scope fixes through [eng-review-fix](../eng-review-fix/SKILL.md). Recheck the affected paths after each batch. Broaden review when shared interfaces or dependencies change. Stop and report unresolved work after three unsuccessful repair rounds, or earlier when further progress needs a decision.
3. Run [eng-validate](../eng-validate/SKILL.md) on the exact candidate. A clean review and passing required checks complete the loop. Record missing evidence and unresolved findings. Use [eng-completion-gate](../eng-completion-gate/SKILL.md) before delivery. Failed or missing mandatory checks and blocking findings yield BLOCKED. Report any explicitly accepted residual risks separately.

## Authorized delivery

Default to a readiness report. For an authorized commit use [eng-git-commit](../eng-git-commit/SKILL.md) and verify the committed tree matches the reviewed changes. Confirm the target remote, branch and exact revision before push. Redact private URL components. Stop on divergence or an unexpected branch. Never force push a protected branch.

- HELD: record the verified local result when the user stops or external authorization is absent.
- PUSHED: after explicit push authorization, check the remote ref against the approved head SHA. A successful command alone is insufficient.
- PR PENDING: a request for draft text, a handoff to [eng-git-pr](../eng-git-pr/SKILL.md), or an outstanding confirmation stays pending. Create a PR only with explicit approval of that action and target.
- PR OPENED: read back the PR URL, repository, base, head SHA and open state from the provider. All must match the approved candidate. Record the evidence in the report.
- UNKNOWN: on timeout or ambiguous response, query the ref and existing PRs by source, target and revision before retrying. Record confirmed failures as FAILED.

## Completion

Archive the scoped diff, verdict, check results, commit hashes and actual delivery outcome. A pending, failed or unknown external step cannot satisfy a requested completed delivery. Report only verified outcomes.
