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
    <button
      className="flex w-full rounded-2xl text-left"
      style={{ backgroundColor: backGroundColor }}
    >
    <div className="min-w-[114px] min-h-[142px]">
      {image ? (
        <AspectRatio ratio={114 / 142}>
          <Image
            alt="meal"
            src={image}
            fill
            className="rounded-2xl object-cover"
          />
        </AspectRatio>
      ) : (
        <div className="flex items-center justify-center w-full h-full pt-14">
          <Icons.loading className="animate-spin" />
        </div>
      )}
    </div>

      <div className="w-full space-y-4 px-4 py-3 font-bold">
        <div className="flex w-full items-center justify-between gap-2">
          <span className="line-clamp-2 leading-none">{name}</span>
          <span>
            <Icons.arrowUpRight className="size-6" />
          </span>
        </div>
        <div className=" flex gap-2.5">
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
        <div className="flex items-center gap-3">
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
    </button>
  );
};

export default MealCard;
