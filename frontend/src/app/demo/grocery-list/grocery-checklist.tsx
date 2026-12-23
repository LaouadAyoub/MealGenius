"use client";

import { useEffect, useState } from "react";
import { cn } from "~/lib/utils";
import { sampleMeals } from "../sample-plan";

const aisles = ["Produce", "Protein and dairy", "Pantry"] as const;
const groceries = sampleMeals.flatMap(meal => meal.ingredients.map(ingredient => ({
  ...ingredient,
  id: `${meal.id}:${ingredient.name}`,
})));
const knownIds = new Set(groceries.map(item => item.id));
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

  return (
    <>
      <div className="flex items-center justify-between gap-2">
        <p role="status" className="text-sm font-semibold">{checked.length} of {groceries.length} checked</p>
        <button
          type="button"
          disabled={checked.length === 0}
          onClick={() => updateChecklist([])}
          className="rounded-lg border border-black bg-[#FAE2D8] px-3 py-1 text-sm font-semibold disabled:opacity-50"
        >
          Clear checkmarks
        </button>
      </div>
      {aisles.map(aisle => (
        <fieldset key={aisle} className="space-y-2">
          <legend className="mb-1 font-plus-jakarta text-lg font-bold">{aisle}</legend>
          {groceries.filter(item => item.aisle === aisle).map(item => {
            const selected = checked.includes(item.id);
            return (
              <label
                key={item.id}
                className={cn("flex cursor-pointer items-center gap-3 rounded-xl border border-black px-3 py-2.5 text-sm", selected ? "bg-[#FECC56]/30" : "bg-[#FFF6F1]")}
              >
                <input
                  type="checkbox"
                  checked={selected}
                  onChange={event => updateChecklist(event.target.checked
                    ? [...checked, item.id]
                    : checked.filter(id => id !== item.id))}
                  className="size-4 shrink-0 accent-black"
                />
                <span className={cn("flex-1 font-semibold", selected && "line-through")}>{item.name}</span>
                <span className="text-slate-600">{item.quantity}</span>
              </label>
            );
          })}
        </fieldset>
      ))}
    </>
  );
}
