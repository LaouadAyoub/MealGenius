import type { UserDashboard } from "~/services/dashboard/type";

export const sampleTargets = {
  FirstName: "Alex",
  JsonUserKeyInfos: {
    BMR: "1,540",
    TotalCaloricNeed: "2,000",
    WaterIntake: "2 L",
    EssentialMicronutrients: [],
    MacronutrientRatio: {
      Protein: { Grams: "125", Percentage: "25" },
      Fats: { Grams: "56", Percentage: "25" },
      Carbohydrates: { Grams: "250", Percentage: "50" },
    },
  },
} satisfies Pick<UserDashboard, "FirstName" | "JsonUserKeyInfos">;

type RecipeIngredient = {
  name: string;
  quantity: string;
  preparation?: string;
  aisle: "Produce" | "Protein and dairy" | "Pantry";
};

type SampleMeal = {
  id: string;
  name: string;
  course: string;
  description: string;
  image: string;
  color: string;
  minutes: number;
  macros: Record<string, string>;
  ingredients: RecipeIngredient[];
  equipment: string;
  instructions: string;
  healthBenefits: string;
  timing: string;
  micronutrients: string;
};

export const sampleMeals: SampleMeal[] = [
  {
    id: "blueberry-yogurt-bowl",
    name: "Blueberry yogurt bowl",
    course: "Breakfast",
    description: "Greek yogurt topped with berries, granola, and a drizzle of honey.",
    image: "/images/breakfast/protein-packed-breakfast.webp",
    color: "#F0E9FC",
    minutes: 5,
    macros: { Proteins: "23 g", Carbohydrates: "44 g", Fats: "9 g", Calories: "350" },
    ingredients: [
      { name: "plain Greek yogurt", quantity: "200 g", aisle: "Protein and dairy" },
      { name: "mixed berries", quantity: "80 g", preparation: "Blueberries and raspberries, rinsed and patted dry.", aisle: "Produce" },
      { name: "granola", quantity: "35 g", preparation: "Keep it separate until serving so it stays crunchy.", aisle: "Pantry" },
      { name: "Honey", quantity: "1 tsp", aisle: "Pantry" },
    ],
    equipment: "- Serving bowl\n- Kitchen scale or measuring cups\n- Teaspoon",
    instructions: `1. **Prepare the fruit.** Rinse the berries and pat them dry so they don't water down the yogurt. Slice any large strawberries.
2. **Build the base.** Spoon the yogurt into a shallow bowl and spread it with the back of a spoon.
3. **Add the toppings.** Arrange the fruit over the yogurt, scatter the granola, and drizzle the honey just before serving.

**Make ahead:** Refrigerate the yogurt and fruit together. Pack the granola separately and add it when you're ready to eat.`,
    healthBenefits: "**Greek yogurt** provides protein. **Berries and oat granola** add fiber, and plain yogurt lets you decide how much honey to add.",
    timing: "**At breakfast:** Assemble the bowl just before eating. For a grab-and-go breakfast, pack the yogurt and berries in a chilled container and carry the granola separately.",
    micronutrients: "- **Calcium:** Greek yogurt\n- **Vitamin C:** Blueberries and raspberries",
  },
  {
    id: "roasted-sweet-potato-bowl",
    name: "Roasted sweet potato bowl",
    course: "Lunch",
    description: "Quinoa, sweet potato, and crispy chickpeas with lemon tahini dressing.",
    image: "/images/lunch/grain-buddha-bowls.webp",
    color: "#FAE2D8",
    minutes: 30,
    macros: { Proteins: "17 g", Carbohydrates: "68 g", Fats: "15 g", Calories: "475" },
    ingredients: [
      { name: "sweet potato", quantity: "180 g", preparation: "Scrubbed and cut into 2 cm cubes.", aisle: "Produce" },
      { name: "dry quinoa", quantity: "45 g", preparation: "Rinsed in a fine sieve.", aisle: "Pantry" },
      { name: "chickpeas", quantity: "100 g", preparation: "Drained, rinsed, and patted dry.", aisle: "Pantry" },
      { name: "baby spinach", quantity: "1 handful", aisle: "Produce" },
      { name: "Tahini", quantity: "1 tbsp", aisle: "Pantry" },
      { name: "lemon", quantity: "½", preparation: "Juiced for the dressing.", aisle: "Produce" },
      { name: "olive oil", quantity: "1 tsp", aisle: "Pantry" },
    ],
    equipment: "- Baking tray and parchment paper\n- Fine sieve and small saucepan with lid\n- Small bowl for the dressing",
    instructions: `1. **Heat the oven to 220°C (425°F).** Line a baking tray. Toss the cubed sweet potato and dried chickpeas in the olive oil. Season to taste and spread them out in a single layer.
2. **Roast for 20–25 minutes.** Turn the sweet potato and shake the chickpeas halfway through. The cubes should be tender with browned edges.
3. **Cook the quinoa while the tray roasts.** Rinse it, cook it according to the packet, then let it sit covered for 5 minutes. Fluff it with a fork.
4. **Mix the dressing.** Stir the tahini with lemon juice. Add water a teaspoon at a time until it pours easily.
5. **Assemble the bowl.** Start with the spinach and quinoa. Add the sweet potato and chickpeas, then spoon over the dressing.

**Make ahead:** Pack the dressing separately and add it at serving time.`,
    healthBenefits: "**Chickpeas and quinoa** contribute plant protein and fiber. **Sweet potato and spinach** round out the bowl with vegetables, and **tahini and olive oil** add unsaturated fats.",
    timing: "**At lunch:** Serve warm after roasting, or pack it as a cold lunch. Keep the dressing separate until serving so the spinach stays crisp.",
    micronutrients: "- **Vitamin A (from beta-carotene):** Sweet potato\n- **Folate:** Chickpeas and spinach\n- **Vitamin C:** Lemon juice",
  },
  {
    id: "salmon-and-asparagus",
    name: "Salmon and asparagus",
    course: "Dinner",
    description: "Herb-roasted salmon with asparagus and sweet potatoes.",
    image: "/images/dinner/sheet-pan-dinners.webp",
    color: "#E1F4E9",
    minutes: 35,
    macros: { Proteins: "34 g", Carbohydrates: "35 g", Fats: "23 g", Calories: "480" },
    ingredients: [
      { name: "salmon fillet", quantity: "150 g", preparation: "Pat dry before seasoning.", aisle: "Protein and dairy" },
      { name: "asparagus", quantity: "120 g", preparation: "Trim the woody ends.", aisle: "Produce" },
      { name: "sweet potato", quantity: "180 g", preparation: "Cut into evenly sized cubes.", aisle: "Produce" },
      { name: "dried herbs", quantity: "½ tsp", preparation: "Use dill, parsley, or thyme.", aisle: "Pantry" },
      { name: "olive oil", quantity: "1 tsp", aisle: "Pantry" },
    ],
    equipment: "- Baking tray and parchment paper\n- Chef's knife and cutting board\n- Instant-read thermometer",
    instructions: `1. **Heat the oven to 200°C (400°F).** Line the tray. Toss the sweet potato with most of the oil and spread the cubes over one half of the tray.
2. **Give the potatoes a head start.** Roast for about 20 minutes while you trim the asparagus and pat the salmon dry.
3. **Add the salmon and asparagus.** Turn the potatoes. Lay the fish skin-side down in the free space, give it a light coat of the remaining oil, and sprinkle on the herbs. Arrange the asparagus alongside.
4. **Roast for another 10–15 minutes.** Check the thickest part of the fish with a thermometer. It should reach 63°C (145°F); the vegetables should be tender.
5. **Plate and serve.** Lift the fish with a spatula and serve with the asparagus and sweet potato.`,
    healthBenefits: "**Salmon** provides protein and omega-3 fats. **Asparagus and sweet potato** add vegetables and fiber to the meal.",
    timing: "**At dinner:** Start the sweet potato about 35 minutes before you plan to eat. Add the salmon and asparagus near the end so everything is ready to serve together.",
    micronutrients: "- **Vitamin D:** Salmon\n- **Folate:** Asparagus\n- **Vitamin A (from beta-carotene):** Sweet potato",
  },
];
