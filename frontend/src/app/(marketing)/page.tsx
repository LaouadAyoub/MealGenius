import Image from "next/image";
import Link from "next/link";
import DemoButton from "~/components/demo-button";
import { buttonVariants } from "~/components/ui/button";
import { DashboardPreview } from "~/components/ui/dashboard-preview";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";
import { cn } from "~/lib/utils";

const authorLink = "inline-flex min-h-8 items-center rounded-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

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
      <footer className="w-full px-4 pb-8 sm:px-7">
        <div className="mx-auto flex max-w-sm items-start gap-4 rounded-2xl border border-black bg-[#FFF6F1] p-4 text-sm sm:items-center">
          <Image
            src="/images/ayoub-laouad.png"
            alt=""
            width={80}
            height={80}
            className="size-16 shrink-0 rounded-lg object-cover sm:size-20"
          />
          <div className="min-w-0">
            <p className="font-plus-jakarta font-bold">Backend by Ayoub Laouad</p>
            <div className="flex flex-wrap gap-x-4">
              <a className={authorLink} href="https://www.linkedin.com/in/laouad-ayoub/">LinkedIn</a>
              <a className={authorLink} href="https://github.com/LaouadAyoub">GitHub</a>
            </div>
            <div className="flex flex-wrap items-center gap-x-3">
              <span className="text-slate-600">CV (PDF)</span>
              <a className={authorLink} href="https://app.ayshort.cc/cv-ayoub-laouad-en.pdf" aria-label="English CV (PDF)">English</a>
              <a className={authorLink} href="https://app.ayshort.cc/cv-ayoub-laouad-fr.pdf" aria-label="CV en français (PDF)" lang="fr">Français</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
