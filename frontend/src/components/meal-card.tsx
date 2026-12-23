import Image from "next/image";
import React from "react";
import { AspectRatio } from "./ui/aspect-ratio";
import { Icons } from "./ui/icons";
import { Separator } from "./ui/separator";

type MealCardProps = {
  name: string;
  macronutrients: {
    [key: string]: string;
  };
  servingSize: string;
  skillLevel: string;
  image: string;
  backGroundColor: string;
};

function transformKey(key: string): string {
  const keyMap: { [key: string]: string } = {
    Proteins: "Protein",
    Carbohydrates: "Carbs",
    Fats: "Fats",
    Calories: "Calories",
  };

  return keyMap[key] || key;
}

const MealCard = ({
  image,
  macronutrients,
  name,
  servingSize,
  skillLevel,
  backGroundColor,
}: MealCardProps) => {
  return (
    <div
      className="flex w-full rounded-2xl text-left"
      style={{ backgroundColor: backGroundColor }}
    >
    <div className="w-[88px] shrink-0 sm:w-[114px]">
      {image ? (
        <AspectRatio ratio={114 / 142}>
          <Image
            alt=""
            src={image}
            fill
            sizes="(max-width: 639px) 88px, 114px"
            unoptimized={image.startsWith("/images/")}
            className="rounded-2xl object-cover"
          />
        </AspectRatio>
      ) : (
        <div className="flex items-center justify-center w-full h-full pt-14">
          <Icons.loading className="animate-spin" />
        </div>
      )}
    </div>

      <div className="min-w-0 flex-1 space-y-3 px-3 py-3 font-bold sm:px-4">
        <div className="flex w-full items-center justify-between gap-2">
          <span className="leading-tight">{name}</span>
          <Icons.arrowUpRight className="size-5 shrink-0" aria-hidden="true" />
        </div>
        <div className="flex flex-wrap gap-2.5">
          {Object.entries(macronutrients).map(([key, value]) => {
            const transformedKey = transformKey(key);
            return (
              <div key={key} className="flex flex-col capitalize text-black/50">
                <span className="text-xs font-medium">{transformedKey}</span>
                <span className="text-sm">{value}</span>
              </div>
            );
          })}
        </div>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <div className="flex items-center gap-1">
            <Icons.serving />
            <span className="text-xs">{servingSize}</span>
          </div>
          <Separator
            orientation="vertical"
            className="h-2 border border-black/50"
          />
          <div className="flex items-center gap-1">
            <Icons.skillLevel />
            <span className="text-xs">{skillLevel}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MealCard;
