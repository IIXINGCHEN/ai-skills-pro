---
name: pipe-ship
description: "Use when a feature needs a resumable workflow with a local handoff or explicitly authorized release. 功能开发与交付。"
disable-model-invocation: true
---

# Feature delivery

For an explicit --profile ultracode request, use the [numbered review handoff](../../engineering/eng-code-review/references/workflow-handoff.md) at the review stage.

Use one run per feature. The default outcome is a verified local working tree. Select delivery or deployment only when requested. A run identifier, tracker selection or past approval grants no permission to commit, publish, push, merge or deploy.

## Run contract

From the project root, open specs/<slug>/RUN.md. For a new run initialize with bash <skill-dir>/scripts/scaffold-run.sh <slug>. Stop on initialization failure. Record goal, acceptance criteria, delivery target, branch and baseline, existing edits, tracker (local by default) and actual checks. Keep previous logs readable. Resume at the earliest incomplete or invalidated step after checking current artifacts and branch. Reconcile remote state before retrying interrupted operations.

Resolve stages by installed skill name, reading their SKILL.md from the real source directory if the host supports it. In a namespaced plugin use its namespace. Respect host restrictions and all approval boundaries. Use the current host and model. When tools or delegation are missing, perform independent steps serially. For isolated concurrent tickets only the coordinator updates RUN.md. Persist decision summaries and evidence paths at boundaries, never private reasoning or secrets.

## Stages

1. **Decisions**. Use [grilling](../grilling/SKILL.md) for unresolved tradeoffs. Reuse the brief and confirm the scope and exclusions.
2. **Specification**. Follow [to-spec](../to-spec/SKILL.md). Confirm acceptance tests and freeze spec.md in this run. Record any later amendment before continuing.
3. **Tickets**. Follow [to-tickets](../to-tickets/SKILL.md). Write one file per ticket in tickets/ with dependency IDs and testable outcomes. Confirm the breakdown before implementation. Keep approved local copies even when tracker publication is authorized.
4. **Implementation**. Use [implement](../../engineering/implement/SKILL.md) on ready tickets. Preserve existing edits. Record tests and ticket reports in reports/. Recheck dependencies before integrating changes. Require an authorized commit scope before any local commit.
5. **Review**. Use [eng-code-review](../../engineering/eng-code-review/SKILL.md) on the actual diff and frozen specification. Apply confirmed in-scope corrections with [eng-review-fix](../../engineering/eng-review-fix/SKILL.md). Run [eng-validate](../../engineering/eng-validate/SKILL.md) after each batch. Stop after three unsuccessful repair rounds, on missing evidence or a blocked verdict. Record remaining findings and exact checks.
6. **Architecture**. For structural changes review the affected modules with [improve-codebase-architecture](../improve-codebase-architecture/SKILL.md). Record deferred opportunities separately. For a local target, hand off the verified diff and record stages 7 and 8 as outside scope. Finish here.
7. **Delivery**. Only for requested delivery, follow [eng-review-and-ship](../../engineering/eng-review-and-ship/SKILL.md). Verify the reviewed revision and record the authorized outcome in reports/. Hold stops the run. A pushed branch or open PR alone does not establish release readiness.
8. **Release**. Only for an approved release, verify the candidate revision, target environment, green checks, rollback artifacts and window. Follow [eng-release-ops-lifecycle](../../engineering/eng-release-ops-lifecycle/SKILL.md). Record the actual deployed revision, health evidence and rollback status under releases/<release-id>.md. Mark unobserved outcomes unverified.

Close only after each requested stage has a recorded outcome and every claimed result points to evidence.
