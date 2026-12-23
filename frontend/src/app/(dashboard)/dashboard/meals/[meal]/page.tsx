"use client";
import Image from "next/image";
import React from "react";
import { AspectRatio } from "~/components/ui/aspect-ratio";
import { Sarabun } from "next/font/google";
import clsx from "clsx";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "~/components/ui/accordion";
import {
  ChefHatIcon,
  ClockIcon,
  CookingPotIcon,
  HeartPulseIcon,
  ShoppingBasketIcon,
  StarIcon,
} from "lucide-react";
import { Icons } from "~/components/ui/icons";
import ReactMarkdown from "react-markdown";
import { useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { MEAL_RECIPE_MUTATION_ID } from "~/hooks/dashboard/useMealRecipe";

const sarabun = Sarabun({ weight: ["400", "700", "800"], subsets: ["latin"] });

function toKebabCase(str: string): string {
  return str
    .toLowerCase()
    .replace(/ /g, "-")
    .replace(/[^\w-]+/g, "");
}

function extractNumberAndUnit(text: string) {
  const regex = /(\d+)([a-zA-Z]+)/;
  const matches = text.match(regex);

  if (matches) {
    const number = matches[1];
    const unit = matches[2];

    return { number, unit };
  } else {
    return { number: null, unit: null };
  }
}

function addWeightToColor(hexColor: string, weight: number): string {
  // Ensure weight is between 0 and 1
  const scale = Math.max(0, Math.min(1, weight));

  // Convert hex to RGB
  let r = parseInt(hexColor.slice(1, 3), 16);
  let g = parseInt(hexColor.slice(3, 5), 16);
  let b = parseInt(hexColor.slice(5, 7), 16);

  // Scale down the RGB values to add weight
  r = Math.round(r * (1 - scale));
  g = Math.round(g * (1 - scale));
  b = Math.round(b * (1 - scale));

  // Convert RGB back to hex
  const rr = r.toString(16).padStart(2, "0");
  const gg = g.toString(16).padStart(2, "0");
  const bb = b.toString(16).padStart(2, "0");

  return `#${rr}${gg}${bb}`;
}
function removePercentageSign(value: string): string {
  if (value.endsWith("%")) {
    return value.slice(0, -1);
  }
  return value;
}

const Page = () => {
  const queryClient = useQueryClient();
  const params = useParams();

  if (!params) {
    return <div>Error: No parameters provided</div>;
  }

  const mealName = params.meal;
  const meals: MealPlan | undefined = queryClient.getQueryData<MealPlan>([
    MEAL_RECIPE_MUTATION_ID,
  ]);
  const singleMeal = meals?.mealPlan.UserMeals.find(
    (meal) => toKebabCase(meal.MealName) === mealName,
  );

  if (!singleMeal) return null;

  const calValue = extractNumberAndUnit(singleMeal.Macronutrients.Calories);
  const servingValue = extractNumberAndUnit(singleMeal.ServingSize);

  const heavyMealColor = addWeightToColor(singleMeal.MealBackgroundColor, 0.05);

  const heavierMealColor = addWeightToColor(
    singleMeal.MealBackgroundColor,
    0.3,
  );

  const lighterMealColor = addWeightToColor(
    singleMeal.MealBackgroundColor,
    -0.5,
  );

  const FatsPercentageWithoutSign = removePercentageSign(
    singleMeal.Macronutrients_Pourcentage.FatsPercentage,
  );
  const CarbsPercentageWithoutSign = removePercentageSign(
    singleMeal.Macronutrients_Pourcentage.CarbsPercentage,
  );
  const ProteinPercentageWithoutSign = removePercentageSign(
    singleMeal.Macronutrients_Pourcentage.ProteinPercentage,
  );
  return (
    <article className={clsx("px-4 pb-36", sarabun.className)}>
      <div
        style={{
          backgroundColor: `${heavyMealColor}8A`,
          borderColor: `${heavyMealColor}`,
        }}
        className="flex flex-col gap-6 md:mx-16 rounded-2xl border-2"
      >
        {singleMeal.MealImage ? (
          <AspectRatio ratio={327 / 230}>
            <Image
              src={singleMeal.MealImage}
              alt={singleMeal.MealName}
              fill
              className="rounded-2xl object-cover"
            />
          </AspectRatio>
        ) : null}
        <div className="flex flex-col gap-8 px-6">
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-4">
                <h2 className="text-2xl font-extrabold leading-7 text-[#1A1616]">
                  {singleMeal.MealName}
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  {/* Mapping Tags */}
                  {singleMeal.Tags.map((tag, index) => (
                    <button
                      className="rounded-full px-2 py-1.5 text-xs font-medium leading-[8px] text-[#1A1616]/80 outline outline-1 outline-black/4"
                      key={`tag-${index}`} // Updated key to be unique
                    >
                      {tag}
                    </button>
                  ))}
                  {/* Mapping MoodSuitability */}
                  {singleMeal.MoodSuitability.map((mood, index) => (
                    <button
                      className="rounded-full px-2 py-1.5 text-xs font-medium leading-[8px] text-[#1A1616]/80 outline outline-1 outline-black/4"
                      key={`mood-${index}`} // Updated key to be unique
                    >
                      {mood}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex flex-col gap-6">
                <div className="flex items-center gap-[7.5px]">
                  <div
                    style={{ backgroundColor: `${heavyMealColor}` }}
                    className="flex items-center gap-2 rounded-full py-2 pl-2 pr-3"
                  >
                    <div className="flex items-center justify-center rounded-full bg-[#F4FFF4] p-2">
                      <Icons.cal />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold leading-[10px] text-[#1D283B]">
                        {calValue.number}
                      </span>
                      <span className="text-xs leading-[8px] text-[#1D283B]">
                        {calValue.unit}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: `${heavyMealColor}AA` }}
                    className="flex items-center gap-2 rounded-full py-2 pl-2 pr-3"
                  >
                    <div className="flex items-center justify-center rounded-full bg-[#F4FFF4] p-2">
                      <Icons.skill />
                    </div>
                    <div className="flex flex-col gap-1">
                      <span className="text-sm font-bold leading-[10px] text-[#1D283B]">
                        Skill
                      </span>
                      <span className="text-xs leading-[8px] text-[#1D283B]">
                        {singleMeal.PreparationSkill}
                      </span>
                    </div>
                  </div>
                  <div
                    style={{ backgroundColor: `${heavyMealColor}AA` }}
                    className="flex items-center gap-2 rounded-full py-2 pl-2 pr-3"
                  >
                    <div className="flex items-center justify-center rounded-full bg-[#F4FFF4] p-2">
                      <Icons.gram />
                    </div>
                    <div className="flex gap-1">
                      <span className="text-sm font-bold leading-[10px] text-[#1D283B]">
                        {servingValue.number + (servingValue.unit ?? "g")}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <div className="relative flex items-center">
                    <div
                      style={{ backgroundColor: `${heavyMealColor}` }}
                      className="relative h-5 w-full rounded-full "
                    >
                      <div
                        className="h-5 rounded-full font-bold bg-[#A09CB0]"
                        style={{
                          width: `${ProteinPercentageWithoutSign}%`,
                        }}
                      />
                      <span className="absolute right-2 font-semibold italic top-1/2 -translate-y-1/2 text-xs leading-4 text-[#1D283B]">
                        {parseFloat(
                          singleMeal.Macronutrients_Pourcentage
                            .ProteinPercentage,
                        ).toString()}
                        %
                      </span>
                      <span className="absolute left-2 top-1/2 font-bold -translate-y-1/2 text-xs leading-[8px] text-[#1D283B]">
                        Protein
                      </span>
                    </div>
                    <span className="min-w-6 pl-4 pr-2 text-sm font-bold leading-[10px] text-[#1D283B]">
                      {singleMeal.Macronutrients.Proteins}
                    </span>
                  </div>
                  <div className="relative flex items-center">
                    <div
                      style={{ backgroundColor: `${heavyMealColor}` }}
                      className="relative h-5 w-full rounded-full"
                    >
                      <div
                        className="h-5 rounded-full bg-[#C6802D]"
                        style={{
                          width: `${CarbsPercentageWithoutSign}%`,
                        }}
                      />
                      <span className="absolute right-2 top-1/2 font-semibold italic -translate-y-1/2 text-xs leading-4 text-[#1D283B]">
                        {parseFloat(
                          singleMeal.Macronutrients_Pourcentage.CarbsPercentage,
                        ).toString()}
                        %
                      </span>
                      <span className="absolute left-2 top-1/2 font-bold -translate-y-1/2 text-xs leading-[8px] text-[#1D283B]">
                        Carbs
                      </span>
                    </div>
                    <span className="min-w-6 pl-4 pr-2 text-sm font-bold leading-[10px] text-[#1D283B]">
                      {singleMeal.Macronutrients.Carbohydrates}
                    </span>
                  </div>
                  <div className="relative flex items-center">
                    <div
                      style={{ backgroundColor: `${heavyMealColor}` }}
                      className="relative h-5 w-full rounded-full bg-[#72C46E]/[.15]"
                    >
                      <div
                        className="h-5 rounded-full bg-[#F0B200]"
                        style={{
                          width: `${FatsPercentageWithoutSign}%`,
                        }}
                      />
                      <span className="absolute right-2 top-1/2 font-semibold italic -translate-y-1/2 text-xs leading-4 text-[#1D283B]">
                        {parseFloat(
                          singleMeal.Macronutrients_Pourcentage.FatsPercentage,
                        ).toString()}
                        %
                      </span>
                      <span className="absolute left-2 top-1/2 -translate-y-1/2 text-xs font-bold leading-[8px] text-[#1D283B]">
                        Fats
                      </span>
                    </div>
                    <span className="min-w-6 pl-4 pr-2 text-sm font-bold leading-[10px] text-[#1D283B]">
                      {singleMeal.Macronutrients.Fats}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-4">
              {/* <h6 className="pl-1 text-sm font-bold leading-[10px] text-[#1D283B]">
                Essential Nutrients
              </h6> */}
              <div
                style={{ backgroundColor: `${heavyMealColor}AA` }}
                className="grid grid-cols-2 gap-x-1 gap-y-1.5 rounded-xl p-2"
              >
                {singleMeal.Micronutrients.map((micros, index) => (
                  <div
                    key={index}
                    style={{ backgroundColor: `${lighterMealColor}` }}
                    className="flex h-5 items-center justify-center rounded-full bg-[#F4FFF4]"
                  >
                    <span className="text-xs font-semibold leading-[8px] text-[#1D283B]">
                      {micros}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div>
            <ReactMarkdown className="text-base leading-[26px] text-[#1A1616]">
              {singleMeal.mealRecipeBreakdown.Introduction}
            </ReactMarkdown>
            <br />
            <br />
            <ReactMarkdown className="text-base leading-[26px] text-[#1A1616]">
              {singleMeal.mealRecipeBreakdown.ServingText}
            </ReactMarkdown>
          </div>
          <div>
            <Accordion type="single" collapsible>
              <AccordionItem
                value="ingredients"
                className="rounded-none border-x-0 px-0 py-6"
              >
                <AccordionTrigger className="py-0">
                  <div className="flex gap-4">
                    <ShoppingBasketIcon className="h-5 w-5 shrink-0 text-black" />
                    <div className="flex flex-col gap-2 text-[#1A1616]">
                      <h2 className="text-left text-xl font-bold leading-[14px]">
                        Ingredients
                      </h2>
                      <span className="text-left text-sm font-medium leading-[10px]">
                        One Serving
                      </span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="mt-8 flex flex-col gap-6">
                    {singleMeal.mealRecipeBreakdown.Ingredients.replace(
                      /\\n/g,
                      "\n",
                    )
                      .split(/\n+/)
                      .map((ingredient, index) => {
                        // Trim the ingredient to remove leading and trailing whitespaces
                        const trimmedIngredient = ingredient.trim();

                        // Check if the trimmed ingredient is not empty
                        if (trimmedIngredient) {
                          return (
                            <div
                              className="flex items-center gap-2"
                              key={index}
                            >
                              <StarIcon className="h-3.5 w-3.5 shrink-0 fill-black" />
                              <ReactMarkdown className="leading-[11px] text-[#1A1616]">
                                {trimmedIngredient}
                              </ReactMarkdown>
                            </div>
                          );
                        }
                        return null;
                      })}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem
                value="tools"
                className="rounded-none border-x-0 px-0 py-6"
              >
                <AccordionTrigger className="py-0">
                  <div className="flex gap-4">
                    <CookingPotIcon className="h-5 w-5 shrink-0 text-black" />
                    <h2 className="text-left text-xl font-bold leading-6 text-[#1A1616]">
                      Appliances / Tools Needed
                    </h2>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="mt-8 flex flex-col gap-6">
                    {singleMeal.mealRecipeBreakdown.AppliancesAndTools.replace(
                      /\\n/g,
                      "\n",
                    )
                      .split(/\n+/)
                      .map((tools, index) => {
                        // Trim the tools string to remove leading and trailing whitespaces
                        const trimmedTools = tools.trim();

                        // Check if the trimmed tools string is not empty
                        if (trimmedTools) {
                          return (
                            <div
                              className="flex items-center gap-2"
                              key={index}
                            >
                              <StarIcon className="h-3.5 w-3.5 shrink-0 fill-black" />
                              <ReactMarkdown className="font-extrabold leading-[11px] text-[#1A1616]">
                                {trimmedTools}
                              </ReactMarkdown>
                            </div>
                          );
                        }

                        // Return null for empty or whitespace-only tools to avoid rendering them
                        return null;
                      })}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem
                value="instructions"
                className="rounded-none border-x-0 px-0 py-6"
              >
                <AccordionTrigger className="py-0">
                  <div className="flex gap-4">
                    <ChefHatIcon className="h-5 w-5 shrink-0 text-black" />
                    <h2 className="text-left text-xl font-bold leading-6 text-[#1A1616]">
                      Cooking Instructions
                    </h2>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="mt-8 flex flex-col gap-8">
                    {singleMeal.mealRecipeBreakdown.DetailedCookingInstructions.replace(
                      /\\n/g,
                      "\n",
                    )
                      .split(/\n+/)
                      .map((detailedInstruction, index) => {
                        // Removing the step indicator from the instruction
                        const cleanedDetailedInstruction = detailedInstruction
                          .replace(/-?\s?\*\*Step \d+:\*\*\s/, "")
                          .trim(); // Trim the result to ensure it's not just whitespace

                        // Check if the cleaned and trimmed instruction is not empty
                        if (cleanedDetailedInstruction) {
                          return (
                            <div
                              className="flex items-baseline gap-4"
                              key={index}
                            >
                              <div className="flex flex-col gap-[9px]">
                                <h1 className="font-bold leading-[11px] text-[#1A1616]">
                                  Step
                                </h1>
                                <span
                                  style={{ color: `${heavierMealColor}` }}
                                  className="text-[32px] font-extrabold leading-[22px] text-[#F88B8B]/50"
                                >
                                  {index > 8 ? index + 1 : `0${index + 1}`}
                                </span>
                              </div>
                              <ReactMarkdown className="font-normal leading-[26px] text-[#1A1616]">
                                {cleanedDetailedInstruction}
                              </ReactMarkdown>
                            </div>
                          );
                        }
                        return null;
                      })}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem
                value="health_benefits"
                className="rounded-none border-x-0 px-0 py-6"
              >
                <AccordionTrigger className="py-0">
                  <div className="flex gap-4">
                    <HeartPulseIcon className="h-5 w-5 shrink-0 text-black" />
                    <h2 className="text-left text-xl font-bold leading-6 text-[#1A1616]">
                      Health benefits
                    </h2>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="mt-8">
                    <ReactMarkdown className="leading-[26px] text-[#1A1616]">
                      {singleMeal.mealRecipeBreakdown.Health_Benefits}
                    </ReactMarkdown>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem
                value="timing"
                className="rounded-none border-x-0 px-0 py-6"
              >
                <AccordionTrigger className="py-0">
                  <div className="flex gap-4">
                    <ClockIcon className="h-5 w-5 shrink-0 text-black" />
                    <h2 className="text-left text-xl font-bold leading-6 text-[#1A1616]">
                      Meal Timing Recommendations
                    </h2>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="mt-8">
                    <ReactMarkdown className="leading-[26px] text-[#1A1616]">
                      {singleMeal.mealRecipeBreakdown.MealTimingRecommendations}
                    </ReactMarkdown>
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem
                value="breakdown"
                className="rounded-none border-x-0 px-0 py-6"
              >
                <AccordionTrigger className="py-0">
                  <div className="flex gap-4">
                    <div className="shrink-0">
                      <Icons.molecule />
                    </div>
                    <h2 className="text-left text-xl font-bold leading-6 text-[#1A1616]">
                      Macronutrient and Micronutrient Breakdown
                    </h2>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="mt-8 flex flex-col gap-3">
                    {singleMeal.mealRecipeBreakdown.Macronutrients_Section.split(
                      "\\n",
                    ).map((macro, index) => {
                      return (
                        <ReactMarkdown
                          key={index}
                          className="leading-[26px] text-[#1A1616]"
                        >
                          {macro}
                        </ReactMarkdown>
                      );
                    })}
                    {singleMeal.mealRecipeBreakdown.Key_Micronutrients.split(
                      "\\n",
                    ).map((micro, index) => {
                      return (
                        <ReactMarkdown
                          key={index}
                          className="leading-[26px] text-[#1A1616]"
                        >
                          {micro}
                        </ReactMarkdown>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
          <ReactMarkdown className="text-base leading-[26px] text-[#1A1616]">
            {singleMeal.mealRecipeBreakdown.Conclusion}
          </ReactMarkdown>
        </div>
      </div>
    </article>
  );
};

export default Page;
