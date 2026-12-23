"use client";
import React from "react";
import Link from "next/link";
import NavbarOnboarding from "~/components/navbar-onboarding";
import { OnboardingProvider, useOnboardingContext } from "~/components/onboarding/onboarding-provider";
import MainCard from "~/components/ui/main-card";

function QuestionnaireFooter() {
  const { resetQuestionnaire } = useOnboardingContext();

  return (
    <footer className="shrink-0 border-t border-black/10 bg-white px-4 py-1 text-center">
      <Link
        href="/"
        replace
        className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2"
        onClick={(event) => {
          if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
            resetQuestionnaire();
          }
        }}
      >
        Back to home
      </Link>
    </footer>
  );
}

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <OnboardingProvider>
      <MainCard footer={<QuestionnaireFooter />}>
        <div className="flex flex-1 flex-col justify-between gap-2">
          <NavbarOnboarding />
          {children}
        </div>
      </MainCard>
    </OnboardingProvider>
  );
};

export default Layout;
