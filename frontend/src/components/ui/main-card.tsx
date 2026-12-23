import React, { ReactNode } from "react";
import { Icons } from "./icons";
import DashboardNav from "../dashboard-nav";
import clsx from "clsx";

const MainCard = ({
  children,
  withDashboardNav = false,
  navigation,
}: {
  children: ReactNode;
  withDashboardNav?: boolean;
  navigation?: ReactNode;
}) => {
  return (
    <div className="relative h-[100dvh] overflow-hidden bg-[#FFF6F1]">
      <Icons.background />
      <div className="flex size-full items-center justify-center px-0 sm:px-10 sm:py-14 md:py-10 md:px-0">
        <div
          className={clsx(
            "relative z-50 mx-auto flex size-full max-w-3xl overflow-hidden bg-white sm:max-h-[912px] sm:rounded-[32px]  sm:shadow-[0_7px_0_black] sm:outline sm:outline-4 sm:outline-black",
            !withDashboardNav && !navigation && "pb-4",
          )}
        >
          <div className="hideScrollbar h-full w-full overflow-y-auto sm:max-h-[912px]">
            {children}
          </div>
          {navigation ?? (withDashboardNav && <DashboardNav />)}
        </div>
      </div>
    </div>
  );
};

export default MainCard;
