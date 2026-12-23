"use client";

import Image from "next/image";
import ExpandableCard from "~/components/ui/expandable-card";
import { Icons } from "~/components/ui/icons";
import { cn, getNutrientColor } from "~/lib/utils";
import { useState, type ReactNode } from "react";

function GroceryThumbnail({ image, showPlaceholder }: { image?: string; showPlaceholder: boolean }) {
  const [failed, setFailed] = useState(false);

  if (image && !failed) {
    return (
      <Image
        src={image}
        alt=""
        width={64}
        height={64}
        unoptimized={image.startsWith("/images/demo/groceries/")}
        className="size-16 shrink-0 rounded-md object-cover"
        onError={() => setFailed(true)}
      />
    );
  }

  if (!showPlaceholder) return null;

  return (
    <span aria-hidden="true" className="grid size-16 shrink-0 place-items-center rounded-md bg-[#FAE2D8]">
      <Icons.groceryList className="size-7" />
    </span>
  );
}

export default function GroceryCard({
  name, nutrients, description, image, action, expandedDetails,
}: {
  name: string;
  nutrients: string[];
  description: string;
  image?: string;
  action?: ReactNode;
  expandedDetails?: ReactNode;
}) {
  return (
    <article className="overflow-hidden rounded-2xl border border-black bg-[#FAF4F1] text-[#1D283B]">
      <ExpandableCard>
        <GroceryThumbnail key={image} image={image} showPlaceholder={Boolean(action)} />
        <div className="min-w-0 flex-1">
          <span className="block text-lg font-bold leading-6">{name}</span>
          <span className="mt-1 flex flex-wrap gap-1">
            {nutrients.map(nutrient => (
              <span key={nutrient} className={cn(getNutrientColor(nutrient), "rounded-full px-2 py-0.5 text-xs font-bold text-white")}>
                {nutrient}
              </span>
            ))}
          </span>
          <span className="mt-1 block text-sm leading-5 group-data-[expanded=false]:line-clamp-2">
            {description}
          </span>
          {expandedDetails && (
            <span className="mt-2 block text-sm font-medium group-data-[expanded=false]:hidden">
              {expandedDetails}
            </span>
          )}
        </div>
      </ExpandableCard>
      {action && <div className="border-t border-black/10 px-4 py-2">{action}</div>}
    </article>
  );
}
