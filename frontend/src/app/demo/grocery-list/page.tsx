import GroceryChecklist from "./grocery-checklist";
import { Icons } from "~/components/ui/icons";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";

export default function DemoGroceries() {
  return (
    <>
      <header className="space-y-2">
        <div className="flex items-center justify-between">
          <h1 className="font-plus-jakarta text-2xl font-bold">Grocery list</h1>
          <Popover>
            <PopoverTrigger aria-label="About the grocery list">
              <Icons.questionMark className="size-5" />
            </PopoverTrigger>
            <PopoverContent align="end">Browse by category, open a card for details, and check off what you already have.</PopoverContent>
          </Popover>
        </div>
        <p className="text-sm leading-6 text-slate-600">
          Ingredients from the sample meal plan. Your checkmarks stay in this browser.
        </p>
      </header>
      <GroceryChecklist />
    </>
  );
}
