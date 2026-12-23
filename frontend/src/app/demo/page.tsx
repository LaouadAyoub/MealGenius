import Link from "next/link";
import Image from "next/image";
import DailyTargets from "~/components/dashboard/daily-targets";
import NutritionGuides from "~/components/dashboard/nutrition-guides";
import { buttonVariants } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { sampleMeals, sampleTargets } from "./sample-plan";

export default function DemoDashboard() {
  return (
    <>
      <header className="space-y-2">
        <h1 className="font-plus-jakarta text-2xl font-bold">Alex’s dashboard</h1>
        <p className="text-sm leading-6 text-slate-600">
          See how MealGenius presents daily targets, a one-day meal plan, and a grocery list for a fictional profile.
        </p>
      </header>
      <DailyTargets data={sampleTargets} />
      <section aria-labelledby="todays-meals" className="space-y-3">
        <h2 id="todays-meals" className="font-plus-jakarta text-xl font-bold">Today’s meals</h2>
        <ul className="grid gap-2 sm:grid-cols-3">
          {sampleMeals.map(meal => (
            <li key={meal.id}>
              <Link
                href={`/demo/meals/${meal.id}`}
                className="flex h-full items-center gap-3 rounded-xl border border-black p-2 text-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{ backgroundColor: meal.color }}
              >
                <Image src={meal.image} alt="" width={56} height={56} className="size-14 shrink-0 rounded-lg object-cover" />
                <span>
                  <span className="block text-xs text-slate-600">{meal.course}</span>
                  <span className="block font-bold">{meal.name}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/demo/meals" className={buttonVariants({ className: "gap-2 font-bold" })}>
          Browse the sample meal plan <Icons.arrowRight aria-hidden="true" />
        </Link>
      </section>
      <NutritionGuides basePath="/demo" />
      <Link href="https://github.com/LaouadAyoub/MealGenius/blob/main/docs/architecture.md" className="inline-block text-sm font-semibold underline underline-offset-4">
        How MealGenius works
      </Link>
    </>
  );
}
