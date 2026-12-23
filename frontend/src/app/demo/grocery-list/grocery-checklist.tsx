"use client";

import { useEffect, useState } from "react";
import GroceryCard from "~/components/dashboard/grocery-card";
import { ScrollArea, ScrollBar } from "~/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { sampleMeals } from "../sample-plan";
import { getDemoIngredientPhoto } from "./ingredient-photos";

const categories = ["Dairy", "Vegetables", "Fruits", "Protein", "Pantry"] as const;
type Category = (typeof categories)[number];
const ingredientDetails: Record<string, { category: Category; nutrients: string[]; description: string }> = {
  "plain Greek yogurt": { category: "Dairy", nutrients: ["Protein", "Calcium"], description: "Use plain yogurt as the creamy base for the breakfast bowl. Stir it before adding the fruit, and keep the granola separate until serving." },
  "mixed berries": { category: "Fruits", nutrients: ["Vitamin C", "Fiber"], description: "Blueberries and raspberries bring color and a lightly tart finish to breakfast. Rinse them and pat them dry before adding them to the yogurt." },
  "sweet potato": { category: "Vegetables", nutrients: ["Vitamin A", "Fiber"], description: "Sweet potato adds sweetness to the quinoa bowl and makes a hearty side for the salmon. Cut it into even pieces so it browns and softens at the same rate." },
  "baby spinach": { category: "Vegetables", nutrients: ["Iron", "Vitamin K", "Folate"], description: "Baby spinach makes a fresh base for the roasted sweet potato bowl. Keep the leaves dry and add the warm quinoa and dressing just before serving." },
  lemon: { category: "Fruits", nutrients: ["Vitamin C"], description: "Fresh lemon juice brightens the tahini dressing. Roll the lemon on the counter before cutting it to make it easier to juice." },
  asparagus: { category: "Vegetables", nutrients: ["Folate", "Vitamin K"], description: "Asparagus roasts alongside the salmon. Trim the woody ends and keep the spears in a single layer so they cook evenly." },
  "salmon fillet": { category: "Protein", nutrients: ["Protein", "Omega-3"], description: "Use a single fillet for the sheet-pan dinner. Pat it dry and season it with dried herbs before adding it to the tray." },
  "dry quinoa": { category: "Pantry", nutrients: ["Fiber", "Magnesium"], description: "Quinoa forms the grain base for the lunch bowl. Rinse it before cooking, rest it covered, and fluff with a fork." },
  chickpeas: { category: "Pantry", nutrients: ["Fiber", "Protein"], description: "Drain and dry the chickpeas before roasting. Give them space on the tray so they crisp up around the edges." },
  granola: { category: "Pantry", nutrients: ["Fiber"], description: "Granola gives the yogurt bowl its crunch. Add it at the last minute." },
  Tahini: { category: "Pantry", nutrients: ["Fat"], description: "This sesame paste forms the base of the lunch dressing. Stir it with lemon juice and thin it with water." },
  "olive oil": { category: "Pantry", nutrients: ["Monounsaturated Fats"], description: "A small amount of oil coats the vegetables and helps them brown in the oven." },
};
const portions = sampleMeals.flatMap(meal => meal.ingredients.map(ingredient => ({
  ...ingredient,
  meal: meal.course,
  id: `${meal.id}:${ingredient.name}`,
})));
type Portion = (typeof portions)[number];
const portionsByIngredient = new Map<string, [Portion, ...Portion[]]>();
for (const portion of portions) {
  const group = portionsByIngredient.get(portion.name);
  if (group) group.push(portion);
  else portionsByIngredient.set(portion.name, [portion]);
}
const groceries = Array.from(portionsByIngredient, ([name, uses]) => {
  const weights = uses.map(use => /^(\d+(?:\.\d+)?) g$/.exec(use.quantity));
  const quantity = uses.length > 1 && weights.every(weight => weight !== null)
    ? `${weights.reduce((sum, weight) => sum + Number(weight?.[1]), 0)} g`
    : uses.map(use => use.quantity).join(" + ");

  const details = ingredientDetails[name];
  return {
    name,
    uses,
    quantity,
    meals: [...new Set(uses.map(use => use.meal))].join(" + "),
    details,
    description: details?.description ?? uses[0].preparation ?? `Used in the sample ${uses[0].meal.toLowerCase()} recipe.`,
  };
});
const knownIds = new Set(portions.map(item => item.id));
const storageItemName = "mealgenius-demo-groceries";

export default function GroceryChecklist() {
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(localStorage.getItem(storageItemName) ?? "[]");
      if (Array.isArray(saved)) {
        setChecked([...new Set<string>(saved.filter((id): id is string =>
          typeof id === "string" && knownIds.has(id)
        ))]);
      }
    } catch {
      // The checklist still works in memory if browser storage is unavailable.
    }
  }, []);

  function updateChecklist(next: string[]) {
    setChecked(next);
    try {
      localStorage.setItem(storageItemName, JSON.stringify(next));
    } catch {
      // Keep the current checklist usable without storage.
    }
  }

  const checkedCount = groceries.filter(item => item.uses.every(use => checked.includes(use.id))).length;

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <p role="status" className="text-sm font-semibold">{checkedCount} of {groceries.length} checked</p>
        <button
          type="button"
          disabled={checked.length === 0}
          onClick={() => updateChecklist([])}
          className="rounded-lg border border-black bg-[#FAE2D8] px-3 py-1 text-sm font-semibold disabled:opacity-50"
        >
          Clear checkmarks
        </button>
      </div>
      <Tabs defaultValue="Vegetables">
        <ScrollArea className="mb-3 rounded-md">
          <TabsList aria-label="Grocery categories" className="w-max justify-start px-1 pb-3 pt-1">
            {categories.map(category => (
              <TabsTrigger key={category} value={category} className="h-20 w-[125px] shrink-0 items-start justify-start text-left">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          <ScrollBar orientation="horizontal" />
        </ScrollArea>
        {categories.map(category => (
          <TabsContent key={category} value={category} className="space-y-3">
            {groceries.filter(item => (item.details?.category ?? "Pantry") === category).map(item => (
              <GroceryCard
                key={item.name}
                name={item.name.charAt(0).toUpperCase() + item.name.slice(1)}
                image={getDemoIngredientPhoto(item.name)}
                nutrients={item.details?.nutrients ?? []}
                description={item.description}
                expandedDetails={item.uses.length > 1 && item.uses.map(use => (
                  <span key={use.id} className="block">{use.meal} · {use.quantity}</span>
                ))}
                action={
                  <label className="flex cursor-pointer items-center gap-2 text-sm">
                    <input
                      type="checkbox"
                      checked={item.uses.every(use => checked.includes(use.id))}
                      onChange={event => {
                        const ids = item.uses.map(use => use.id);
                        updateChecklist(event.target.checked
                          ? [...new Set([...checked, ...ids])]
                          : checked.filter(id => !ids.includes(id)));
                      }}
                      className="size-4 shrink-0 accent-black"
                    />
                    <span className="flex-1">Got it<span className="sr-only">: {item.name}</span></span>
                    <span className="text-right text-slate-600">{item.quantity} · {item.meals}</span>
                  </label>
                }
              />
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </>
  );
}
