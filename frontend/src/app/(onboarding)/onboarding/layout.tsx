"use client";
import React from "react";
import NavbarOnboarding from "~/components/navbar-onboarding";
import { OnboardingProvider } from "~/components/onboarding/onboarding-provider";
import MainCard from "~/components/ui/main-card";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <OnboardingProvider>
    <MainCard withDashboardNav={false}>
        <div className="flex flex-1 flex-col justify-between gap-2">
          <NavbarOnboarding />
          {children}
        </div>
      </MainCard>
    </OnboardingProvider>
  );
};

export default Layout;
