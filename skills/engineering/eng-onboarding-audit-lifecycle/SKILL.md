---
name: eng-onboarding-audit-lifecycle
description: "Use when a team needs a read-only assessment before taking over a repository. 只读接手评估。"
disable-model-invocation: true
---

# Read-only onboarding

1. Inspect repository instructions, manifests and entry points. Use [eng-prime-context](../eng-prime-context/SKILL.md) for the initial map. Apply only its read-only steps.
2. Trace runtime dependencies and conventions with [eng-analyze-codebase](../eng-analyze-codebase/SKILL.md). Review the architecture and documented assumptions using [eng-multidimensional-audit](../eng-multidimensional-audit/SKILL.md). Keep all findings in the current response.
3. Separate existing check results from current observations. For a strict read-only request, report unverified tests and build steps. If running the target project's own scripts is expressly authorized, use [eng-validate](../eng-validate/SKILL.md) within that scope.
4. Return one report with evidence paths, entry points, observed risks and verification gaps. Persist only a specifically requested artifact at an approved destination. On resumption recheck the branch and evidence before relying on an earlier report.
