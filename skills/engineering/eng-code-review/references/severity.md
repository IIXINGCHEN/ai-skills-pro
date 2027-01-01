# Priority mapping

Use the P level as the source of truth. The legacy label is a display grouping for existing reports.

| Priority | Meaning | Legacy label |
| --- | --- | --- |
| P0 | Blocking failure, reproducible crash or data loss | CRITICAL |
| P1 | Likely failure on a core path | CRITICAL |
| P2 | Edge-case defect, performance regression or maintainability risk | WARNING |
| P3 | Low-impact design, documentation or coverage defect | WARNING |
| P4 | Cosmetic issue without behavioral impact | SUGGESTION |
| P5 | Optional improvement | SUGGESTION |
| P6 | Observation or known tradeoff | SUGGESTION |

Assess the consequence and confidence independently. Treat unresolved P0/P1 as blocking. For other levels record the affected acceptance criterion and actual impact. A failed mandatory check always blocks. P5/P6 stay outside ordinary bulk fixes. Keep the original ID when recording a revised priority.
