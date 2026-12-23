"use client";
import { cn } from "lib/utils";
import React from "react";
import { Icons } from "./icons";

const ExpandableCard = ({ children }: { children: React.ReactNode }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <button
      data-expanded={isExpanded}
      className={cn(
        "group relative flex overflow-hidden rounded-2xl border border-black bg-[#FF6A17]/5 p-4 text-start text-[#1D283B]",
      )}
      onClick={() => setIsExpanded((prev) => !prev)}
    >
      <Icons.chevronDown className="absolute right-3 top-3 size-6 transition-transform  group-data-[expanded=true]:rotate-180" />
      {children}
    </button>
  );
};

export default ExpandableCard;
