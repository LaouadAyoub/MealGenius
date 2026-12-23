# MealGenius frontend

This is the original React and Next.js frontend for MealGenius. It contains the landing page, nutrition questionnaire, account screens, meal dashboard, recipe pages and grocery list. The ASP.NET Core backend lives at the repository root and builds separately.

The snapshot comes from the original frontend at `6e612e7`. The import removes legacy tracking, deployment configuration and live payment values. Checkout is inactive by default.

## Run locally

Use Node.js 22 or later and pnpm 10.7.0. From this directory:

```powershell
Copy-Item .env.example .env.local
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. To check a production build locally, use `pnpm build` and `pnpm start`.

`NEXT_PUBLIC_API_URL` points to the ASP.NET Core API and defaults to `http://localhost:5139` in the example. Stripe settings are optional and should remain blank for portfolio development. Use only a test Stripe configuration for local payment work.

## Known gaps

- The landing page can be previewed with the backend offline. The original account, dashboard and generation flows still depend on API compatibility work. Some calls target legacy routes, including demo login and token validation.
- Some questionnaire images still point to retired Blob Storage. Replacing the lunch images is tracked in [#4](https://github.com/LaouadAyoub/MealGenius/issues/4).
- An account-free dashboard using sample data is tracked in [#5](https://github.com/LaouadAyoub/MealGenius/issues/5).
- This snapshot stays on Next.js 14 for the local import. Move to a supported release and review dependencies before publishing a hosted frontend.
