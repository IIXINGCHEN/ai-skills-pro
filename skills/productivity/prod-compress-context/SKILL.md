---
name: prod-compress-context
description: "Use when a continuing session needs a short checkpoint to fit its context window. 上下文压缩。"
disable-model-invocation: true
---

# Compress Context

Generate a high-density, loss-resistant context summary to allow seamless continuation of complex or long-running agent sessions.

> Note: this skill is user-triggered only (`disable-model-invocation`). The model cannot checkpoint on your behalf when context runs low: invoke it yourself before the context window fills, ideally at a natural pause between stages.

## Checkpoint Structure

First confirm the project root directory (e.g. the git repository root); all relative paths below are anchored to it.

Save to `.scratch/<context-name>.md`:

```markdown
# Session Context Checkpoint: <Topic / Goal>

## 1. Goal & Current Progress
- **Primary Objective**: <Original task definition>
- **Current Status**: In Progress | Blocked | Complete
- **Next Immediate Action**: <Specific next step to execute>

## 2. Key Decisions & Technical Architecture
- Architectural choices agreed upon with rationale.
- Constraints or trade-offs established.

## 3. Files Examined & Modified
- `path/to/file1.ext`: Created / Modified / Read (summary of purpose)
- `path/to/file2.ext`: Target for next edit

## 4. Unresolved Issues & Blockers
- Pending questions or edge cases to address.
```

---

## Checkable Completion Criteria

- [ ] Checkpoint saved to `.scratch/<context-name>.md`.
- [ ] Goal, current status, and next immediate action are explicit enough to resume cold.
- [ ] Key decisions, touched files, and unresolved blockers all captured without loss of intent.
