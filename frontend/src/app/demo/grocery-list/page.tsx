import GroceryChecklist from "./grocery-checklist";

export default function DemoGroceries() {
  return (
    <>
      <header className="space-y-2">
        <h1 className="font-plus-jakarta text-2xl font-bold">Grocery list</h1>
        <p className="text-sm leading-6 text-slate-600">
          Ingredients from the sample meal plan. Your checkmarks stay in this browser.
        </p>
      </header>
      <GroceryChecklist />
    </>
  );
}
