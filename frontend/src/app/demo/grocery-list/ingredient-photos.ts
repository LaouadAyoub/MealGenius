const ingredientPhotos: Readonly<Record<string, string>> = {
  "plain Greek yogurt": "plain-greek-yogurt",
  "mixed berries": "mixed-berries",
  granola: "granola",
  Honey: "honey",
  "sweet potato": "sweet-potato",
  "dry quinoa": "dry-quinoa",
  chickpeas: "chickpeas",
  "baby spinach": "baby-spinach",
  Tahini: "tahini",
  lemon: "lemon",
  "olive oil": "olive-oil",
  "salmon fillet": "salmon-fillet",
  asparagus: "asparagus",
  "dried herbs": "dried-herbs",
};

export function getDemoIngredientPhoto(ingredient: string): string | undefined {
  const photo = ingredientPhotos[ingredient];
  return photo ? `/images/demo/groceries/${photo}.webp` : undefined;
}
