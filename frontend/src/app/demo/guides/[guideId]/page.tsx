import Link from "next/link";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { nutritionGuides } from "~/components/dashboard/nutrition-guides";

const sampleGuides = {
  goals: `Alex’s sample goal is to make weekday meals easier to plan.

## Plan one day

1. Pick a breakfast, lunch, and dinner from the [sample meal plan](/demo/meals).
2. Check your pantry before adding ingredients to the shopping list.
3. Prepare one ingredient ahead, such as a batch of quinoa.

## Review what worked

Keep the meals that fit your schedule. Swap a recipe if it takes longer than you have that day.`,
  hydration: `The water target shown in the dashboard is part of Alex’s fictional profile.

## Build reminders into your day

- Keep a glass or bottle nearby while you work.
- Use regular moments like breakfast or lunch as reminders.
- Open the **Water** tab on the [dashboard](/demo) to see how MealGenius presents a hydration target.`,
  macrotargets: `The Macros tab illustrates how MealGenius displays energy and macronutrients.

## Read the sample plan

- **Protein:** look at the yogurt, chickpeas, and salmon in Alex’s meals.
- **Carbohydrates:** compare the quinoa, granola, and sweet potato.
- **Fat:** notice ingredients like tahini and olive oil.

The numbers in the demo illustrate the interface. [View the sample meal plan](/demo/meals) to see the breakdown for each recipe.`,
  micronutrition: `The sample grocery cards group nutrients by ingredient so the list is easier to explore.

## Explore the grocery list

[Open the grocery list](/demo/grocery-list), select **Vegetables**, and expand the spinach card. Compare its tags with sweet potato and asparagus. The tags illustrate how the original product displays micronutrients alongside a recipe’s ingredients.`,
  guthealth: `The sample day includes beans, whole grains, berries, and vegetables.

## See how the ingredients fit together

- Add berries and granola to the breakfast yogurt bowl.
- Pair quinoa and chickpeas with spinach at lunch.
- [Browse the grocery list](/demo/grocery-list) to find the ingredients grouped by aisle.`,
} satisfies Record<(typeof nutritionGuides)[number]["id"], string>;

export const dynamicParams = false;

export function generateStaticParams() {
  return nutritionGuides.map(({ id }) => ({ guideId: id }));
}

export default function DemoGuide({ params }: { params: { guideId: string } }) {
  const guide = nutritionGuides.find(({ id }) => id === params.guideId);
  if (!guide) notFound();

  return (
    <>
      <Link href="/demo" className="text-sm font-semibold underline underline-offset-4">Back to dashboard</Link>
      <h1 className="font-plus-jakarta text-2xl font-bold">{guide.title}</h1>
      <ReactMarkdown className="prose prose-sm max-w-none rounded-2xl border border-[#1D283B] bg-[#FAF4F1] p-5 text-[#1D283B]">
        {sampleGuides[guide.id]}
      </ReactMarkdown>
    </>
  );
}
