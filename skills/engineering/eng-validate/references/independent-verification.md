# Independent verification

Input: original review, approved set, per-step records and exact candidate. Reconcile every ID before judging the result. Read the evidence independently. Use a fresh reviewer when the host supports one, otherwise identify the result as same-agent recheck. Seven checks do not imply seven reviewers. Keep the candidate and earlier reports unchanged. Run only checks permitted by the current task.

1. Match the project, revision, local changes, approved IDs and actual changed files. Stop on ambiguous provenance.
2. Trace each claim to the original requirement, trigger and observed consequence.
3. Inspect the fix and confirm the cause was addressed. Compare baseline and candidate through the same entry point where feasible.
4. Check adjacent behavior, earlier successful fixes, compatibility and failure handling.
5. Re-run authorized regression checks. Inspect assertions for weakened or skipped coverage. Record command, exit status and evidence per ID.
6. Confirm snapshot identity, creation records and recovery instructions. Exercise restoration only in an authorized disposable fixture.
7. Reconcile omissions, deferrals, rollback outcomes and current candidate evidence. A new change invalidates affected verdicts.

For each approved ID give the reviewer mode, candidate, evidence, residual risk and one verdict:

- PASS: required checks and the acceptance criterion are verified.
- CONDITIONAL PASS: required checks pass but a nonblocking residual risk needs explicit acceptance. Keep it open pending the decision.
- FAIL: the original failure remains or a regression was observed.
- NEEDS SECOND FIX: describe the correction and issue the next suggestion ID under the original finding. Require fresh approval before editing.
- UNVERIFIED: the check could not run, evidence is stale or a record is missing. Specify the smallest reproducible next check.

A rolled-back change is unverified until checked again. Preserve unresolved IDs in the report. Hand back to the caller without changing code. Only PASS closes an item as verified. Aggregate accepted conditional outcomes separately for the completion gate.
