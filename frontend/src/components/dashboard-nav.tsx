"use client";
import { motion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Icons } from "./ui/icons";
import NavLink from "./ui/nav-link";

const tabs = [
  {
    id: "dashboard",
    href: "/dashboard",
    label: "Dashboard",
    icon: <Icons.home />,
  },
  {
    id: "groceryList",
    href: "/dashboard/grocery-list",
    label: "Grocery List",
    icon: <Icons.groceryList />,
  },
  {
    id: "meals",
    href: "/dashboard/meals",
    label: "Meals",
    icon: <Icons.meals />,
  },
];

const DashboardNav = () => {
  const pathname = usePathname();

  const [activeTab, setActiveTab] = useState<string | undefined>();




  useEffect(() => {
    if (pathname) {
      const matchingTab = tabs.find((tab) => pathname === tab.href);
      const isGuideSubpath = pathname.startsWith("/dashboard/guides");
      const isMealDetail = pathname.startsWith("/dashboard/meals");

      if (matchingTab) {
        setActiveTab(matchingTab.id);
      }
      // else if (isGuideSubpath) {
      //   setActiveTab("dashboard");
      // } else if (isMealDetail) {
      //   setActiveTab("meals");
      // } else {
      //   setActiveTab(undefined);
      // }
    }

  }, [pathname]);

  return (
    <nav className="absolute bottom-6 left-1/2 w-full -translate-x-1/2 rounded-full p-6 md:max-w-[688px] md:p-0">
      <div className="relative flex h-20 items-center justify-center overflow-hidden rounded-full border-2 border-black bg-white text-xs shadow-[0px_4px_4px_0px] shadow-black/35">
        {tabs.map((tab, index) => (
          <div
            className="flex flex-1 flex-col items-center justify-center font-bold"
            key={index}
            style={{ WebkitTapHighlightColor: "transparent" }}
          >
            <NavLink
              id={tab.id}
              href={tab.href}
              className="group relative flex flex-col items-center justify-center"
              onClick={() => setActiveTab(tab.id)}
            >
              {tab.icon}
              <span>{tab.label}</span>
              {activeTab === tab.id && (
                <motion.span
                  layoutId="underline"
                  className="absolute -bottom-5 left-0 right-0 h-[7px] rounded-t-full bg-[#FCBC08]"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                />
              )}
            </NavLink>
          </div>
        ))}
      </div>
    </nav>
  );
};

export default DashboardNav;
