---
name: eng-linux-security
description: "Use when an approved firewall change needs a read-back against a trusted snapshot. 防火墙策略核对。"
disable-model-invocation: true
---

# Linux firewall change review

1. Identify the host, firewall manager and approved policy. Confirm independent recovery access and the management allowlist with the operator. Verify the current management endpoint explicitly even under sudo. Stop if the active firewall is owned by a different manager.
2. Record the current policy, service availability, policy owner and restoration procedure in a protected location. Keep addresses and policy contents out of public reports. Review exemptions, separate rate accounting from temporary bans and confirm expiry and legitimate shared-client behavior on a staging host.
3. Validate a site-approved nftables transaction using the backend check mode. Require an operator-reviewed restore plan, a second management connection and explicit approval for the exact deployment window. Use the site's managed deployment mechanism, with atomic replacement of only the managed policy. Record failures and stop on any error.
4. Use [the read-back check](scripts/verify-table.sh) with the table family, name and an approved snapshot from the same backend version. Compare the entire stateless table. Treat drift, absent controls, failed queries or an unknown backend as unverified. For policies with dynamic data, investigate differences manually before acceptance.
5. Verify management access independently, normal application traffic and policy persistence. If checks fail, use the approved restoration procedure and verify access again. A matching snapshot alone establishes configuration equality only.

## Completion

- [ ] Approved policy verified against the active table and the persistence source.
- [ ] Independent management access and normal service checks passed.
- [ ] Change record contains the verification outcome and the restoration evidence.
