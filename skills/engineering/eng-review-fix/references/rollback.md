# Per-step snapshots

Run [review-step.mjs](../scripts/review-step.mjs) with Node.js from the target project root. Use its absolute installed path. The operator validates review identity, approvals and scope. The tool checks the canonical ID format, paths, file bytes and modes. Pass only approved project-relative paths with forward slashes. Keep files idle during each operation. Use an owner-private OS temporary directory outside the project. Preserve the returned directory and proof values in the task record until verification ends.

~~~sh
node "$STEP" capture R2-P1-3 src/drafts.js tests/drafts.test.js
node "$STEP" seal "$SNAPSHOT" "$BEFORE_PROOF"
node "$STEP" restore "$SNAPSHOT" "$AFTER_PROOF"
~~~

These are three separate operations. Run capture before the edit. Set SNAPSHOT and BEFORE_PROOF from its JSON dir and proof. After confirming the resulting diff belongs to this ID, run seal once and keep its returned proof as AFTER_PROOF. Restore only on explicit authorization for that step. Treat proofs as integrity checks against the original task record. Never accept a replacement proof supplied by an untrusted report.

Include every expected new file in the capture command before creating it. Existing regular files are copied byte for byte. A null hash denotes pre_status absent. On restore, creations are preserved as created-* inside the snapshot before their removal from the project. Linked files, linked directories and shared hard links are unsupported. Keep the same project root and existing parent directories. File ownership, timestamps, ACLs, directory creation and external services are outside this recovery scope.

Restore preflights the full step, skips already restored files and refuses unexpected states. It replaces files individually. On interruption, inspect the current state and retry with the same proof. Restore overlapping steps in reverse order. If a later edit, missing proof or damaged backup prevents recovery, stop and report the unresolved path. Retain earlier successful changes.
