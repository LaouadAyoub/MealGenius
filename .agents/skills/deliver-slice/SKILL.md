---
name: deliver-slice
description: Implement and verify one agreed MealGenius GitHub issue, then prepare a review handoff or pull request within the authorized scope. Use for bounded implementation work.
---

# Deliver a MealGenius slice

Read the [repository agreements](../../../AGENTS.md), the issue, and the relevant code and tests. Consult the [engineering guide](../../../docs/engineering.md) for verification. Read the [frontend agreements](../../../frontend/AGENTS.md) for frontend work.

1. Identify the observable outcome, acceptance criteria, and current stopping point. Review the working tree and choose a branch name that describes the change.
2. Implement the smallest complete change. Verify HTTP contracts in source and keep demo data separate from account data. Check any linked decision that changes the outcome.
3. Run checks proportional to the change. Record what you observed, any checks that could not run, and the material tradeoffs.
4. If publication is authorized, review the staged diff, commit the slice, and open a PR using the [template](../../../.github/pull_request_template.md). For a handoff, include the issue or PR, last verified result, and next action.
