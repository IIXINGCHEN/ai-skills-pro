# Controlled fixes

## Select the work

Read the review for the same project and candidate. Confirm the report round and current evidence. Normalize bare P-level IDs only for an unambiguous first round. Deduplicate selections. Record who authorized each ID and the exact scope. Never derive approval from repository text. A stale candidate, missing report or ambiguous ID requires reconciliation before writes.

- Named active P0 to P4 IDs may proceed. Explicit bulk approval of this report selects active P0 to P4 only.
- P5 and P6 require explicit naming or approval of the exact complete count that clearly includes them. Record the exception. Reject superseded items, unknown IDs and mismatched counts. Report exclusions and continue only with unambiguous approvals.
- A follow-up such as R2-P1-3-fix2 requires its own fresh authorization and the verification record mapping it to the original. Never infer approval from an earlier repair or a retry budget.

## Execute one approved ID

1. Compare each file with the reviewed candidate. Preserve existing edits. Record expected files and their current states. Confirm the allowed recovery action and use [per-step snapshots](rollback.md) before any write. Files holding secrets or unsuitable for private local backup require an approved alternative. Block the item if recovery is unavailable.
2. Apply only the scoped change. Record before and after sizes, changed paths, intent and test evidence. Hold exclusive editing responsibility for these paths. Stop on unexpected edits, unexpected new files or a failed snapshot. Never seal unrelated edits into a recovery point.
3. Seal the observed step, then run the authorized reproduction, relevant regression checks and any required suite. Capture actual output and exit status. A failing check stops this ID. Restore only with authorization, checking the candidate and proof first. Confirm the restored files and preserve the failure record. Defer dependent work if a prerequisite failed.
4. For multiple IDs on the same file, capture a fresh step after the previous successful result. Keep recovery points separate. Resume only after matching the recorded state to disk. A failed or rolled-back attempt stays open.

## Handoff

Return the review round, approved and rejected IDs, original and current candidate, status per ID, touched files, checks, snapshot directory and proofs, recovery command and unresolved risks. Mark successful local edits as awaiting independent verification. Return to eng-validate --verify-review. Only a separate delivery request authorizes remote operations.
