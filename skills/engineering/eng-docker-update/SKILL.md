---
name: eng-docker-update
description: "Use when a Compose rollout needs replica health checks and recovery evidence. 容器更新。"
disable-model-invocation: true
---

# Docker Compose rollout

1. Confirm the Compose project, file, active profiles, expected replica counts, downtime budget and maintenance window. Inventory running container image IDs, immutable registry digests and volume mounts. Exclude jobs from the long-running service plan only with an explicit outcome check. Store the previous deployment manifest and verified rollback instructions before changing tags.
2. Compare local and remote digests. Skip unchanged services. Present the changes and rollback triggers and obtain explicit approval. For single replicas, disclose restart time. Use a separate verified rolling deployment strategy when continuous availability is required.
3. Pull only approved images. Recreate one approved batch at a time. Preserve volumes and previous images. Stop on any command error. Treat timeouts as unknown until the active deployment has been inspected.
4. Run [the health check](scripts/check-health.mjs) from the project directory with Node 20+, passing the Compose file and every expected long-running service with its replica count. Use the same Compose environment as the deployment. The command reads all containers including exited ones and requires a passing HEALTHCHECK on each expected replica. For a service without one, stop and establish a documented application probe before proceeding.

~~~sh
node <skill-dir>/scripts/check-health.mjs <compose-file> <service>=<replicas> ...
~~~

5. Verify application probes, image IDs and the original volume bindings independently. On failure halt the rollout, execute the approved rollback using the saved manifest and pinned images, then repeat the checks. Report failed or unverified rollback until every original service is healthy on the recorded image. Retain the original failure even after successful recovery.
6. Archive the service counts, checks, timestamps and rollback evidence. Image cleanup is a separate operation requiring a reviewed list of superseded IDs and explicit approval after the retention period.

## Completion

- [ ] Every expected replica and endpoint passed and the deployed digests match the plan.
- [ ] Volume bindings verified and rollback artifacts retained.
