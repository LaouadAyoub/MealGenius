import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(input: string | number): string {
  const date = new Date(input);
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function getCookie(name: string): string | null {
  const value = `; ${document.cookie}`;
  const parts = value.split(`; ${name}=`);
  if (parts.length === 2) return parts.pop()?.split(';').shift() || null;
  return null;
}
export function getNutrientColor(nutrient: string) {
  const nutrientColors = {
    Iron: "bg-red-800", // Iron-rich foods are often red meat
    "Vitamin C": "bg-orange-500", // Vitamin C is associated with oranges and citrus
    "Vitamin K": "bg-green-600", // Green leafy vegetables are a good source of Vitamin K
    Fibers: "bg-green-700", // Fibers are associated with various green plants
    "Vitamin A": "bg-yellow-600", // Beta-carotene, a type of Vitamin A, is in yellow/orange veggies
    Antioxidants: "bg-purple-600", // Berries are rich in antioxidants and are often purple
    Protein: "bg-blue-700", // Blue might indicate the 'building blocks' aspect of protein
    Carbohydrates: "bg-yellow-500", // Carbs include starchy, yellow foods like bananas and bread
    Fats: "bg-blue-300", // A lighter color for fats, can be harder to associate
    "Vitamin E": "bg-yellow-300", // Often found in nuts and seeds
    "Vitamin B12": "bg-pink-600", // Can be linked to animal products which are often pinkish
    Calcium: "bg-gray-400", // Dairy products are a common source of calcium
    Magnesium: "bg-gray-400", // Magnesium doesn't have a strong color association
    Zinc: "bg-orange-700", // Found in shellfish which can have a deeper orange color
    Potassium: "bg-red-500", // Potassium is abundant in bananas, which can also be red
    "Vitamin D": "bg-yellow-300", // Sunshine vitamin, light yellow like sunlight
    "Vitamin B1 (Thiamin)": "bg-lime-600", // Associated with vegetables and grains
    "Vitamin B2 (Riboflavin)": "bg-yellow-400", // Often found in yellow/orange foods like eggs
    "Vitamin B3 (Niacin)": "bg-orange-600", // Common in meats and grains
    "Vitamin B5 (Pantothenic Acid)": "bg-blue-400", // Widespread in food, blue for its ubiquity
    "Vitamin B6 (Pyridoxine)": "bg-teal-500", // Found in cereals, leg
    "Vitamin B7 (Biotin)": "bg-indigo-500", // Also called vitamin H for hair and skin
    "Vitamin B9 (Folate)": "bg-green-500", // Leafy greens are a major source
    Chromium: "bg-purple-700", // Trace mineral not widely discussed
    Selenium: "bg-red-600", // Found in a variety of meats and nuts
    Manganese: "bg-pink-500", // Present in plant foods
    Copper: "bg-orange-800", // Copper color for obvious reasons
    Iodine: "bg-blue-600", // Associated with the ocean, seafood
    Fluoride: "bg-teal-400", // Associated with dental health, fresh feel
    Molybdenum: "bg-gray-600", // Industrial metal color for a lesser-known nutrient
    Phosphorus: "bg-indigo-300",
    "Omega-3 Fatty Acids": "bg-blue-800",
  };
  return (
    nutrientColors[nutrient as keyof typeof nutrientColors] || "bg-gray-500"
  );
}
