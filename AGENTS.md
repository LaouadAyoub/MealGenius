# MealGenius working agreements

- Start new features with a GitHub issue. Agree on one observable outcome and work on a focused branch. Small documentation fixes can use a lighter path.
- Read the issue, affected code, and existing tests. Confirm API contracts from the controllers and request models before changing a frontend caller.
- Keep authorization, payment, and generation rules in the .NET backend. Keep the portfolio demo separate from real accounts and use synthetic data.
- Match verification to what changed. Report what passed, what was checked manually, and what remains unverified. Keep merge and deployment decisions with the project owner.
- Name branches and commits after the work, for example `feat/import-nextjs-frontend` or `fix/lunch-card-images`. Leave tool names out of branch names, commit messages, and routine PR text.

## Where to look

- [Engineering guide](docs/engineering.md) and [Calm Engineering playbook](https://app.notion.com/p/42974d05d2f1816aa332e103fa137836) for the workflow.
- [Product brief](docs/product-brief.md) and [roadmap](docs/roadmap.md) for scope.
- [README](README.md#running-locally), [architecture](docs/architecture.md), [API notes](docs/api.md), and [verification record](docs/verification.md) for setup and current behavior.
- [Frontend agreements](frontend/AGENTS.md) and [design brief](frontend/frontend-design.md) for frontend changes.
- [Deliver a slice](.agents/skills/deliver-slice/SKILL.md) for implementing and verifying an agreed issue.
