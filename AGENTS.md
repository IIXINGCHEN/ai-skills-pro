# AI Skills Pro

The selected skill defines the task. Use the smallest applicable workflow and respect the user's requested scope. Check prerequisites before transitioning between stages. Record evidence for each claimed result, and distinguish failed, blocked and unverified checks.

## Library maintenance

- Keep one owner for each capability. Edit catalog.json for task selection, permissions and dependencies. Update package.json and the plugin manifest for path changes.
- A manual entry needs explicit selection. Within an approved workflow, read linked stage instructions only where the host permits it. Preserve authorization boundaries for commits, external writes and deployment.
- Use the current model and available host tools. Default to serial work. Parallel work requires independent inputs, isolated changes and a single integration owner.
- Run npm run sync after catalog edits and npm run check before handoff. For plugin changes validate the actual plugin and check the installed inventory.
