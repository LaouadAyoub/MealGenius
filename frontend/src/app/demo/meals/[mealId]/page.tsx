import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, CookingPot, HeartPulse, Network, ShoppingBasket, Utensils } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "~/components/ui/accordion";
import { buttonVariants } from "~/components/ui/button";
import { sampleMeals } from "../../sample-plan";

export const dynamicParams = false;

export function generateStaticParams() {
  return sampleMeals.map(meal => ({ mealId: meal.id }));
}

export default function DemoRecipe({ params }: { params: { mealId: string } }) {
  const meal = sampleMeals.find(recipe => recipe.id === params.mealId);
  if (!meal) notFound();

  const macronutrients = Object.entries(meal.macros)
    .map(([label, amount]) => `- **${label}:** ${amount}${label === "Calories" ? " kcal" : ""}`)
    .join("\n");

  const sections = [
    {
      id: "ingredients",
      title: "Ingredients",
      Icon: ShoppingBasket,
      markdown: meal.ingredients
        .map(({ name, quantity, preparation }) =>
          `- **${quantity} ${name}**${preparation ? ` — ${preparation}` : ""}`,
        )
        .join("\n"),
    },
    { id: "tools", title: "Appliances / Tools Needed", Icon: Utensils, markdown: meal.equipment },
    { id: "instructions", title: "Cooking Instructions", Icon: CookingPot, markdown: meal.instructions },
    { id: "benefits", title: "Health Benefits", Icon: HeartPulse, markdown: meal.healthBenefits },
    { id: "timing", title: "Meal Timing Recommendations", Icon: Clock, markdown: meal.timing },
    {
      id: "nutrition",
      title: "Macronutrient and Micronutrient Breakdown",
      Icon: Network,
      markdown: `### Macronutrients\n\nIllustrative values per serving.\n\n${macronutrients}\n\n### Micronutrients\n\n${meal.micronutrients}`,
    },
  ];

  return (
    <>
      <Link href="/demo/meals" className="text-sm font-semibold underline underline-offset-4">
        Back to the meal plan
      </Link>
      <header className="space-y-2">
        <p className="text-sm font-semibold text-slate-600">{meal.course} · {meal.minutes} min · 1 serving</p>
        <h1 className="font-plus-jakarta text-2xl font-bold">{meal.name}</h1>
        <p className="text-slate-600">{meal.description}</p>
      </header>
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-black bg-[#FAE2D8] sm:aspect-video">
        <Image src={meal.image} alt="" fill unoptimized className="object-cover" />
      </div>
      <Accordion type="multiple" defaultValue={["ingredients", "instructions"]}>
        {sections.map(({ id, title, Icon, markdown }) => (
          <AccordionItem key={id} value={id} className="rounded-none px-0 py-2">
            <AccordionTrigger className="gap-3 px-1 py-3 text-left">
              <span className="flex items-center gap-3 font-plus-jakarta text-lg font-bold">
                <Icon className="size-5 shrink-0" aria-hidden="true" />
                {title}
              </span>
            </AccordionTrigger>
            <AccordionContent className="px-1">
              <ReactMarkdown className="prose prose-sm max-w-none text-[#1D283B]">
                {markdown}
              </ReactMarkdown>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      <Link href="/demo/grocery-list" className={buttonVariants({ className: "font-bold" })}>
        Open the grocery list
      </Link>
    </>
  );
}
