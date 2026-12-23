# MealGenius frontend

This is the original React and Next.js frontend for MealGenius. It contains the landing page, nutrition questionnaire, account screens, meal dashboard, recipe pages and grocery list. The ASP.NET Core backend lives at the repository root and builds separately.

[Try the live frontend demo on Vercel](https://mealgenius-ayoub.vercel.app/). It runs with bundled sample data and requires no account.

The snapshot comes from the original frontend at `6e612e7`. The import removes legacy tracking, deployment configuration and live payment values. Checkout is inactive by default.

## Run locally

Use Node.js 22 or later and pnpm 10.7.0. From this directory:

```powershell
Copy-Item .env.example .env.local
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. To check a production build locally, use `pnpm build` and `pnpm start`.

Choose **Try the demo** on the landing page or open `http://localhost:3000/demo`. **Explore the questionnaire** previews six taste questions and leads to the same preset plan. The dashboard, Nutrition Guides, recipes, and grocery list use fictional sample data and bundled assets, so they run with the backend offline. Browse grocery categories, expand ingredient cards for per-meal quantities, and check off items. Checkmarks are stored in the browser.

`NEXT_PUBLIC_API_URL` points to the ASP.NET Core API and defaults to `http://localhost:5139` in the example. Stripe settings are optional and should remain blank for portfolio development. Use only a test Stripe configuration for local payment work.

## Known gaps

- The original account, dashboard and generation flows still depend on API compatibility work. Account token validation still references a legacy route.
- The breakfast, lunch, dinner, and snack cards use local WebP images. A card shows its food description if the image fails to load.
- This snapshot stays on Next.js 14 for the local import. Move to a supported release and review dependencies before publishing a hosted frontend.
