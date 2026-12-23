import { Icons } from "./icons";
import Image from "next/image";

const reasons = [
  {
    icon: <Icons.clock className="h-6 w-6" />,
    title: "Save Time, Make Life Easier",
    description:
      "Meal planning and grocery shopping can eat up hours of your week. MealGenius eliminates the guesswork by providing a complete, ready-to-use collection of personalized recipes and grocery lists—all in just a few clicks.",
  },
  {
    icon: <Icons.brain className="h-6 w-6" />,
    title: "Eat Smarter, Feel Amazing",
    description:
      "Your health goals are unique, and MealGenius is here to help you achieve them. From balanced meals to energy-boosting options, our customized nutritional guidance is designed to support your lifestyle.",
  },
  {
    icon: <Icons.settings className="h-6 w-6" />,
    title: "Tailored to Your Needs",
    description:
      "No matter your dietary preferences or restrictions—vegan, keto, gluten-free, or anything else—MealGenius creates a plan that fits you perfectly. Every recipe and grocery list is tailored to your specific tastes and goals.",
  },
  {
    icon: <Icons.sparkles className="h-6 w-6" />,
    title: "Endless Recipe Inspiration",
    description:
      "Stuck in a recipe rut? MealGenius has you covered with a wide variety of delicious, practical recipes that make meal prep fun and exciting. Say goodbye to boring meals and hello to fresh, flavorful ideas!",
  },
  // {
  //   icon: <Icons.Discount className="h-8 w-8" />,
  //   title: "⚡ BLACK FRIDAY: 70% OFF Today Only!",
  //   description:
  //     "Get instant access to MealGenius at our biggest discount ever! One-time payment for lifetime access to personalized recipes, smart shopping lists, and nutrition guides. No subscriptions, no recurring fees—grab this deal before it's gone!"
  // }
];

export function ReasonsSection() {
  return (
    <section className="w-full max-w-7xl px-4 py-6 md:px-8">
      <h2 className="text-center text-2xl font-bold md:text-3xl">
        5 Reasons to Try MealGenius
      </h2>
      <div className="mt-8 flex flex-col gap-8">
        {reasons.length > 0 && (
          <div className="flex flex-col gap-4 rounded-lg border p-6 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center gap-3">
              {reasons[0]?.icon}
              <h3 className="font-semibold">{reasons[0]?.title}</h3>
            </div>
            <p className="text-muted-foreground">{reasons[0]?.description}</p>
          </div>
        )}

        <div className="relative h-[300px] w-full overflow-hidden rounded-lg">
          <Image
            src="/Landing-page-images/Frigo.jpg"
            alt="Organized Refrigerator"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        {reasons.slice(1, 3).map((reason, index) => (
          <div
            key={index + 1}
            className="flex flex-col gap-4 rounded-lg border p-6 shadow-sm transition-all hover:shadow-md"
          >
            <div className="flex items-center gap-3">
              {reason.icon}
              <h3 className="font-semibold">{reason.title}</h3>
            </div>
            <p className="text-muted-foreground">{reason.description}</p>
          </div>
        ))}

        <div className="flex flex-col gap-4 rounded-lg border p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center gap-3">
            {reasons[3]?.icon}
            <h3 className="font-semibold">{reasons[3]?.title}</h3>
          </div>
          <p className="text-muted-foreground">{reasons[3]?.description}</p>
        </div>

        <div className="relative h-[300px] w-full overflow-hidden rounded-lg">
          <Image
            src="/Landing-page-images/home-page-meal-prep.jpg"
            alt="Meal Preparation Feature"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
        </div>

        <div className="flex flex-col gap-4 rounded-lg border p-6 shadow-sm transition-all hover:shadow-md">
          <div className="flex items-center gap-3">
            {reasons[4]?.icon}
            <h3 className="font-semibold">{reasons[4]?.title}</h3>
          </div>
          <p className="text-muted-foreground">{reasons[4]?.description}</p>
        </div>
      </div>
    </section>
  );
}