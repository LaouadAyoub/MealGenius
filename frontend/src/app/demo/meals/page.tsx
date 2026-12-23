import Link from "next/link";
import MealCard from "~/components/meal-card";
import { sampleMeals } from "../sample-plan";

export default function DemoMeals() {
  return (
    <>
      <header className="space-y-2">
        <h1 className="font-plus-jakarta text-2xl font-bold">Sample meal plan</h1>
        <p className="text-sm leading-6 text-slate-600">Open a recipe to see its ingredients and cooking steps.</p>
      </header>
      <ul className="space-y-4">
        {sampleMeals.map(meal => (
          <li key={meal.id}>
            <Link
              href={`/demo/meals/${meal.id}`}
              aria-label={`View recipe for ${meal.name}`}
              className="block rounded-2xl border border-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <MealCard
                name={meal.name}
                image={meal.image}
                macronutrients={meal.macros}
                servingSize="1 serving"
                skillLevel={meal.course}
                backGroundColor={meal.color}
              />
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
