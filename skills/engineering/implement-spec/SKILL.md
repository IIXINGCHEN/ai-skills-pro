---
name: implement-spec
description: "Use when the user wants the full set of tickets attached to an approved spec implemented. 整份规格实施。"
disable-model-invocation: true
---

Give each worker a fresh context containing only its assigned ticket, dependencies and acceptance criteria. Use a new scope for final integrated review. Updating an existing PR requires authorization and preservation of issue links.

# Implement a specification

Read the approved specification and its tickets. Confirm the target working tree, baseline and allowed changes. Reject missing blockers or a cycle before editing.

- Process ready tickets in dependency order with [implement](../implement/SKILL.md). Recompute readiness after every accepted result. Use one working tree serially by default.
- Use concurrent workers only when the host provides them and work is independent. Assign disjoint scopes and isolated worktrees. Each worker reports a diff, affected files and verification results. Stop on conflicting edits. The coordinator integrates authorized changes and updates the ticket log.
- Verify the integrated diff against the entire specification. Run the full project suite and record missing coverage. Report each unresolved ticket with its reason. Mark complete only after the integrated result passes acceptance checks.
- Creating commits, updating a remote tracker, opening PRs, merging and removing worktrees require explicit authorization for those actions. Keep user edits intact.
