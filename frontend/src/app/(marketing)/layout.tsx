import Link from "next/link";
import React from "react";
import { Icons } from "~/components/ui/icons";
import MainCard from "~/components/ui/main-card";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <MainCard withDashboardNav={false}>
      <div className="flex flex-1 flex-col justify-between">
        <header className="px-4 py-3 sm:px-7">
          <Link href="/" aria-label="MealGenius home">
            <Icons.logo />
          </Link>
        </header>
        {children}
      </div>
    </MainCard>
  );
};

export default Layout;
