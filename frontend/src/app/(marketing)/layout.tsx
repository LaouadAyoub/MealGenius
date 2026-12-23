import { MenuIcon } from "lucide-react";
import Link from "next/link";
import React from "react";
import SignInButton from "~/components/auth/sign-in-button";
import DemoButton from "~/components/demo-button";
import { Icons } from "~/components/ui/icons";
import MainCard from "~/components/ui/main-card";
import { PromoBanner } from "~/components/marketing/promo-banner";

const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <MainCard withDashboardNav={false}>
      <div className="flex flex-1 flex-col justify-between">
        <div>
        {/* <PromoBanner /> */}
          <nav className="flex items-center justify-between px-2 py-3 md:px-10">
            <Link href="/">
              <Icons.logo />
            </Link>
            <SignInButton />
          </nav>
        </div>
        {children}
      </div>
    </MainCard>
  );
};

export default Layout;
