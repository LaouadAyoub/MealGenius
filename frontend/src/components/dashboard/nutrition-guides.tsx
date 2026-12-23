import Guide from "./guide";
import { Icons } from "~/components/ui/icons";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";

type GuideIcon = "goals" | "hydration" | "target" | "micronutrients" | "gutHealth";

export const nutritionGuides = [
  { id: "goals", title: "Goals", description: "A full detailed guide for you on how to reach your nutrition goals", icon: "goals" },
  { id: "hydration", title: "Hydration", description: "Stay fluid with hydration strategies for health", icon: "hydration" },
  { id: "macrotargets", title: "Macronutrition targets", description: "Find your perfect mix of proteins, fats, and carbs for daily vitality", icon: "target" },
  { id: "micronutrition", title: "Micronutrition", description: "Optimize your well-being with essential vitamins and minerals", icon: "micronutrients" },
  { id: "guthealth", title: "Gut Health", description: "A detailed guide to improve your gut health", icon: "gutHealth" },
] as const satisfies readonly { id: string; title: string; description: string; icon: GuideIcon }[];

export default function NutritionGuides({ basePath = "/dashboard" }: { basePath?: "/dashboard" | "/demo" }) {
  return (
    <section aria-labelledby="nutrition-guides">
      <div className="flex items-center justify-between">
        <h2 id="nutrition-guides" className="font-plus-jakarta text-xl font-bold">Nutrition Guides</h2>
        <Popover>
          <PopoverTrigger aria-label="About nutrition guides">
            <Icons.questionMark className="size-5" />
          </PopoverTrigger>
          <PopoverContent align="end">
            Explore goals, hydration, macronutrients, micronutrients, and gut health.
            {basePath === "/demo" && " These are sample guides for Alex’s fictional profile."}
          </PopoverContent>
        </Popover>
      </div>
      <div className="mt-4 flex flex-col gap-3">
        {nutritionGuides.map(({ id, ...guide }) => (
          <Guide key={id} {...guide} href={`${basePath}/guides/${id}`} />
        ))}
      </div>
    </section>
  );
}
