"use client";

import React from "react";
import DashboardNav from "~/components/dashboard-nav";
import { Button } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { Drawer, DrawerContent, DrawerTrigger } from "~/components/ui/drawer";
import SignOutButton from "~/components/auth/sign-out-button";
import MainCard from "~/components/ui/main-card";
import MenuDrawer from "~/components/dashboard/menu-drawer";
import { useIsDemo } from "~/hooks/auth/useIsDemo";
import ExitDemoButton from "~/components/exit-demo-button";

const Layout = ({ children }: { children: React.ReactNode }) => {

  return (
    <MainCard withDashboardNav={true}>
      <div className="relative flex size-full flex-col">
        <nav className="flex items-center justify-between px-5 py-2.5">
          <button>
            <Icons.logo />
          </button>
          <div className="flex items-center space-x-4">
          <MenuDrawer />
          </div>
        </nav>
        {children}
      </div>
    </MainCard>
  );
};

export default Layout;
