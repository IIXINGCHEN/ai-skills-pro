# Finding records

Identify the project and baseline before allocating IDs. Use R<round>-P<level>-<sequence> with positive round and sequence numbers. Sequence restarts at 1 within each priority and round. Accept P1-2 as shorthand for R1-P1-2 only with an unambiguous first-round report. Keep IDs stable when priorities or locations are corrected. The P component records the priority at allocation; the level field holds the current priority.

Read available history for this project. Reserve explicit round numbers first, then assign unnumbered historical reports the lowest unused positive numbers in chronological order. Include clean rounds. Allocate the next round above the maximum. Resolve conflicting histories with the user. With incomplete history qualify the scope as session-local and reconcile against the authoritative report before any write.

Each actionable record contains 15 fields. Example for a controlled fixture:

~~~yaml
id: R2-P1-3
title: Retry duplicates a saved draft
level: P1
location: src/drafts.js saveDraft
type: consistency
trigger: retry after an interrupted acknowledgement
consequence: two drafts appear for one save
evidence: the retry fixture found two rows for one request
confidence: reproduced
direction: reuse the recorded request identifier
status: active
replaced_by: []
verification: repeat the same save and assert exactly one row
reproduction: run the retry fixture twice with the same request
order: 1
~~~

Record unavailable reproduction as such. A superseded record lists replacement IDs. Preserve the original history and require approval for replacements. Use a new suggestion ID such as R2-P1-3-fix2 for a second attempt and increment the suffix on later attempts. Attach the parent ID and evidence from verification. Original approval does not transfer.
