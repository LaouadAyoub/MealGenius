# MealGenius frontend working agreements

Follow the [repository agreements](../AGENTS.md). Read the [design brief](frontend-design.md) before changing screens or interactions.

- Use the existing Next.js App Router, React, TypeScript, Tailwind, and pnpm lockfile. Routes are in `src/app/`, shared UI in `src/components/`, and API access in `src/services/` and query hooks.
- Give each state value one owner. Type props and API boundaries, and verify the backend contract in the source rather than relying on legacy route names.
- Keep the sample dashboard independent of live authentication and generation. Use local images and accessible fallbacks.
- For learning requests, explain one concept and leave room for Ayoub to try it. For implementation requests, complete the agreed slice and show the evidence.
- Use `pnpm install --frozen-lockfile`, `pnpm lint`, and `pnpm build` from this folder. For UI changes, check the affected route on mobile and desktop. See [local setup](README.md).
