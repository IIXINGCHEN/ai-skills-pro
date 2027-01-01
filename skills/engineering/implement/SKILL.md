---
name: implement
description: "Use when the user selects a standalone task or specific ticket for implementation. 单项实现。"
disable-model-invocation: true
---

For a ticket reference, resolve its title, parent specification and dependencies before editing. Identify the ticket in the work report.

# Implement a ticket

1. Read the selected ticket, parent specification, dependencies and acceptance criteria. Verify the working tree, branch, baseline and existing edits. Stop on a blocked prerequisite or conflicting edit.
2. Implement the smallest complete change. For behavior changes use [tdd](../tdd/SKILL.md) at the observable boundary. Record a failing reproduction when feasible, then the passing check and relevant adjacent cases.
3. Run the project's applicable type, test and build commands. Use [eng-code-review](../eng-code-review/SKILL.md) on the actual change including new files. Rerun affected checks after corrections. Stop with the failing command and remaining issue after three unsuccessful repair rounds.
4. Return a ticket report with files, checks, omissions and residual risk. The coordinator owns run state. Default to local changes. Commit only within an explicitly authorized scope on the verified branch. External publication requires separate authorization.
