# Ultracode workflow handoff

Use this sequence only when the caller selects Ultracode. Preserve the project root, scope, revision, prior edits, approval boundaries and run record across stages. Resolve installed names using the current host. Stop at a missing dependency or restriction.

1. Apply eng-code-review --profile ultracode in the caller's review stage. Report the numbered findings. In review-only mode stop here.
2. For a repair request, use eng-review-fix with the current report and approved IDs only. This replaces automatic repair of numbered findings. Wait for missing approvals. Preserve earlier IDs on resume. Each follow-up needs fresh approval even within an existing repair budget.
3. Pass the reviewed revision, fix records and approved set to eng-validate --verify-review. Do not promote a same-agent recheck to independent execution. Keep evidence per ID.
4. Use eng-completion-gate with the approved set, current revision and verification records. Stale or missing mandatory evidence, unresolved blockers, pending fixes and failed verification block delivery. Resume the caller's completion checks only after that reconciliation. Respect the caller's approval gates for commits and remote actions.
