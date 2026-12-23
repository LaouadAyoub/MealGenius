import Link from "next/link";
import type { ReactNode } from "react";
import { Icons } from "~/components/ui/icons";
import MainCard from "~/components/ui/main-card";
import DemoNav from "./demo-nav";

export const metadata = { title: "Portfolio demo" };

export default function DemoLayout({ children }: { children: ReactNode }) {
  return (
    <MainCard navigation={<DemoNav />}>
      <header className="space-y-4 border-b border-black/10 bg-[#FFF6F1] p-4 sm:px-7">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" aria-label="MealGenius home">
            <Icons.logo />
          </Link>
          <Link href="/" className="text-sm font-semibold underline underline-offset-4">
            Exit demo
          </Link>
        </div>
        <p className="rounded-xl bg-[#FAE2D8] px-3 py-2 text-sm leading-5">
          <strong>Portfolio demo</strong> · Sample data, no account needed.
        </p>
      </header>
      <main className="space-y-5 px-4 pb-28 pt-6 sm:px-7">{children}</main>
    </MainCard>
  );
}
