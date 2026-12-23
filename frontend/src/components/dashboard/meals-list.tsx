"use client";

import { useEffect, useMemo, useState } from "react";
import { cn } from "~/lib/utils";
import { Icons } from "../ui/icons";
import { ScrollArea, ScrollBar } from "../ui/scroll-area";
import MealCard from "../meal-card";
import {
  MEAL_RECIPE_MUTATION_ID,
  useMealRecipe,
} from "~/hooks/dashboard/useMealRecipe";
import MealsListLoading from "./meals-list-loading";
import { useVersion } from "~/hooks/dashboard/useVersion";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import Link from "next/link";

export function toKebabCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");
}
const MealsList = () => {
  const [disabled, setDisabled] = useState(false);
  const queryClient = useQueryClient();
  const [currentVersion, setCurrentVersion] = useState(0);
  const [currentVersionImage, setCurrentVersionImage] = useState(0);
  const { data: version } = useVersion({ disabled });

  const { data: list } = useMealRecipe({
    disabled: currentVersion === 0 && currentVersionImage === 0,
  });
  const [selectedTags, setSelectedTags] = useState<string[]>();

  const tags = useMemo(() => {
    const allTags = list?.mealPlan.UserMeals?.flatMap((meal) => meal.Tags) ?? [];
    return Array.from(new Set(allTags));
  }, [list?.mealPlan.UserMeals]);

  const filteredMeals = useMemo(() => {
    if (!selectedTags) return list?.mealPlan.UserMeals;
    return list?.mealPlan.UserMeals.filter((meal) =>
      selectedTags.every((tag) => meal.Tags.includes(tag)),
    );
  }, [list?.mealPlan.UserMeals, selectedTags]);

  useEffect(() => {
    // Check if versions have been updated from 0 to a higher number
    if (
      ((version?.MealPlanVersion ?? 0) > 0 && currentVersion === 0) ||
      ((version?.MealsImagesVersion ?? 0) > 0 && currentVersionImage === 0)
    ) {
      // Update state to reflect the new versions
      setCurrentVersion(version?.MealPlanVersion ?? 0);
      setCurrentVersionImage(version?.MealsImagesVersion ?? 0);

      // Refetch meal recipe queries if versions have changed
      queryClient.refetchQueries({
        queryKey: [MEAL_RECIPE_MUTATION_ID],
      });
    }

    // Optionally, handle disabling other functionalities based on version checks
    if (
      (version?.MealPlanVersion ?? 0) > 0 &&
      (version?.MealsImagesVersion ?? 0) > 0
    ) {
      setDisabled(true);
    }
  }, [version, currentVersion, currentVersionImage, queryClient]);

  if (currentVersion === 0 && currentVersionImage === 0)
    return <MealsListLoading {...version} />;

  return (
    <div className="px-5 pb-28">
      <div className="flex items-center justify-between">
        <h1 className="font-plus-jakarta text-xl font-bold">Meals</h1>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark className="size-5" />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
          <div>
            <p>This screen features <strong>meal recipes</strong> tailored to your preferences and nutritional goals. Each option includes:</p>
            <ul>
              <li><strong>Caloric information</strong>: to help you manage your energy intake.</li>
              <li><strong>Macronutrient breakdown</strong>: showing the balance of proteins, carbs, and fats.</li>
              <li><strong>Meal categorization</strong>: like breakfast, lunch, or dinner, for easy planning.</li>
              <li><strong>Difficulty level</strong>: indicating how simple or challenging the recipe is to make.</li>
            </ul>
            <p>Choose any recipe to see detailed instructions and <strong>start cooking</strong>your way to a healthier you!</p>
          </div>
          </PopoverContent>
        </Popover>
      </div>
      <ScrollArea className=" whitespace-nowrap rounded-md">
        <div className="flex flex-wrap gap-2">
          <div className="flex gap-2 py-2 mb-4 ">
            {tags.map((tag) => (
              <button
                key={tag}
                className={cn(
                  selectedTags?.includes(tag) ? "bg-[#FCBC08]" : "bg-gray-100",
                  "flex  items-center gap-2 rounded-full px-4 py-1 text-sm font-semibold",
                )}
                type="button"
                onClick={() => {
                  setSelectedTags((prev) => {
                    if (prev?.includes(tag)) {
                      return prev?.filter((t) => t !== tag);
                    }
                    return prev ? [...prev, tag] : [tag];
                  });
                }}
              >
                <span>{tag}</span>
                {selectedTags?.includes(tag) && (
                  <Icons.close className="size-3.5" />
                )}
              </button>
            ))}
          </div>
        </div>
        <ScrollBar className="bg-[#FAF4F1] my-2" orientation="horizontal" />
      </ScrollArea>

      <div className="flex flex-col gap-4">
        {filteredMeals?.map((meal) => (
          <Link
            key={meal.MealName}
            href={`./meals/${toKebabCase(meal.MealName)}`}
          >
            <MealCard
              image={meal.MealImage}
              macronutrients={meal.Macronutrients}
              name={meal.MealName}
              servingSize={meal.ServingSize}
              skillLevel={meal.MealType?.[0] ?? 'default'}
              backGroundColor={meal.MealBackgroundColor}
            />
          </Link>
        ))}
      </div>
    </div>
  );
};

export default MealsList;
