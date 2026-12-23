
import React from "react";
import { Icons } from "~/components/ui/icons";
import MainCard from "~/components/ui/main-card";
import Link from "next/link";

const FeedbackLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <MainCard>
      <div className="relative flex size-full flex-col">
        <nav className="flex items-center justify-between px-5 py-2.5">
          <button>
            <Icons.logo />
          </button>
        </nav>
        <div className="relative flex items-center justify-center p-3 pb-12">
          <div className="absolute left-2 md:left-3 flex h-full items-center justify-center">
            <Link href="/dashboard">
              <Icons.arrowLeft className="transition-transform hover:scale-110" />
            </Link>
          </div>
          <div className="flex flex-col items-center">
          <span className="text-lg font-bold">Give us your feedback</span>
          <span className="text-sm font-sembold">Help us Help you!</span>
          </div>

        </div>
        {children}
      </div>
    </MainCard>
  );
};

export default FeedbackLayout;
