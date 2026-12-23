import Link from "next/link";
import DailyTargets from "~/components/dashboard/daily-targets";
import NutritionGuides from "~/components/dashboard/nutrition-guides";
import { buttonVariants } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { sampleTargets } from "./sample-plan";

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
      <NutritionGuides basePath="/demo" />
      <Link href="/demo/meals" className={buttonVariants({ className: "gap-2 font-bold" })}>
        Browse the sample meal plan <Icons.arrowRight aria-hidden="true" />
      </Link>
    </>
  );
}
