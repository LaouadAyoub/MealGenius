"use client";
import { cn } from "lib/utils";
import React from "react";
import { Icons } from "./icons";

const ExpandableCard = ({ children }: { children: React.ReactNode }) => {
  const [isExpanded, setIsExpanded] = React.useState(false);

  return (
    <button
      type="button"
      aria-expanded={isExpanded}
      data-expanded={isExpanded}
      className={cn(
        "group relative flex w-full items-start gap-3 p-4 pr-10 text-start focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2",
      )}
      onClick={() => setIsExpanded((prev) => !prev)}
    >
      <Icons.chevronDown aria-hidden="true" className="absolute right-3 top-3 size-6 transition-transform group-data-[expanded=true]:rotate-180" />
      {children}
    </button>
  );
};

export default ExpandableCard;
