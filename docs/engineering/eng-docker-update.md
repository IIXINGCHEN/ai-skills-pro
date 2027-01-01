# 容器更新 · /eng-docker-update

[任务目录](../../CATALOG.zh-CN.md) · [执行说明](../../skills/engineering/eng-docker-update/SKILL.md) · 手动调用

<!-- usage -->
# Docker Compose updates

Invoke `/eng-docker-update` with the project, service inventory, downtime budget and approved rollout window. Record previous image IDs and verify all replicas and application probes. Retain rollback artifacts for the full recovery window.
