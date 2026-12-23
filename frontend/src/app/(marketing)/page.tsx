import Link from "next/link";
import DemoButton from "~/components/demo-button";
import { buttonVariants } from "~/components/ui/button";
import { DashboardPreview } from "~/components/ui/dashboard-preview";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";
import { cn } from "~/lib/utils";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center gap-8">
      <section className="flex max-w-xl flex-col items-center gap-3 px-5 pt-4 text-center">
        <div aria-hidden="true"><Illustrations.brainChef /></div>
        <h1 className="font-plus-jakarta text-3xl font-bold">A day of meals, planned for you</h1>
        <p className="text-slate-600">
          Explore the taste questionnaire or try a sample meal plan with recipes and a grocery checklist.
        </p>
      </section>
      <div className="grid w-full grid-cols-1 gap-3 px-4 sm:grid-cols-2 sm:px-7">
        <DemoButton />
        <Link
          href="/onboarding/preview"
          className={cn(buttonVariants({ size: "lg" }), "h-14 w-full gap-2 px-4 py-0 text-base")}
        >
          Explore the questionnaire
          <Icons.arrowRight aria-hidden="true" />
        </Link>
      </div>
      <DashboardPreview />
    </main>
  );
}
