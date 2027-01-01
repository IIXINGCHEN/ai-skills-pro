---
name: ask-matt
description: "Use when the user requests a map of planning and learning workflows. 任务路径选择。"
disable-model-invocation: true
---

Use the current project tracker and glossary. For multiple tickets choose a single coordinating workflow. Start each independent work item from its own verified handoff.

# Choose a working method

Identify the desired deliverable and recommend a single starting command. Explain what input it needs and where it ends. Leave execution to the user's selection.

- Unclear plan: /grilling. For project vocabulary use /domain-modeling.
- Evidence gap: /research. For unanswered stakeholder questions use /to-questionnaire.
- Written specification: /to-spec. For a dependency graph use /wayfinder or split a settled plan with /to-tickets.
- One ticket: /implement. A whole approved specification: /implement-spec.
- A resumable feature: /pipe-ship. A local packaged release: /pipeline.
- A standards and requirements review: /eng-code-review. For architecture options use /improve-codebase-architecture.
- A learning sequence: /teach. To revisit an unclear explanation use /wait-what.

Check availability in the installed host before presenting the command. If missing, report the required skill name.
