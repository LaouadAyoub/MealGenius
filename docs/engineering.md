# Calm Engineering in MealGenius

The [shared playbook](https://app.notion.com/p/42974d05d2f1816aa332e103fa137836) describes the approach across projects. The linked issue, source code, and local docs supply the facts for a MealGenius change.

## From issue to review

1. Define one visible or testable outcome, its acceptance criteria, and exclusions in a GitHub issue.
2. Read the nearby guidance and check the existing behavior on a focused branch. Resolve ordinary design decisions in the slice and flag choices that change scope.
3. Implement the smallest complete change. Show the outcome and record the commands, results, and remaining gaps.
4. When authorized, commit a coherent change and open a PR. Link the issue with `Closes #<number>` if merging delivers it. Review correctness and compatibility before optional style improvements.
5. Update setup or API docs where behavior changed. For a handoff, record the issue or PR, last verified result, and next action.

## Ownership and coding defaults

- Controllers expose HTTP contracts. Services own generation and integration behavior. PostgreSQL records account and job state, and RabbitMQ delivers background work. Follow [architecture](architecture.md) and [API notes](api.md).
- Next.js owns presentation and browser interactions. Keep sample demo data separate from account-backed data. Use the existing components and client functions where they fit.
- Name states and failure paths clearly. Forward cancellation for async work where supported. For queue, payment, and database changes, reason about retries and partial success. Add abstractions when they clarify a real boundary.
- Keep secrets, live payment settings, and production data outside the public repository. Treat frontend environment variables as public.

## Evidence for review

| What changed | Start with |
| --- | --- |
| Backend rule or HTTP contract | Run relevant .NET tests. Exercise authorization, status codes, and failure cases affected by the change. |
| Persistence, queue, or webhook | Add focused integration evidence when needed. Report skipped PostgreSQL and broker-dependent checks separately. |
| Frontend visuals or behavior | Run lint and build. Exercise the changed route at narrow and wide widths and inspect keyboard, empty, or failure states as relevant. |
| Docs or templates | Verify commands and claims against the implementation. Check paths, links, and the staged diff. |

Use the [local setup](../README.md#running-locally), [frontend commands](../frontend/README.md#run-locally), and [backend CI](../.github/workflows/azure-webapps-dotnet-core.yml). A build proves compilation. Runtime behavior needs an appropriate smoke or integration check.
