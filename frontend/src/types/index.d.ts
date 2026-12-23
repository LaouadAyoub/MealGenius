type userDashboard = {
  userGoalsGuide: string;
  MacroTargets: string;
  MicroGuide: string;
  WaterIntake: string;
  GutHealthGuide: string;
  JsonUserKeyInfos: {
    BMR: string;
    TotalCaloricNeed: string;
    WaterIntake: string;
    EssentialMicronutrients: string[];
    MacronutrientRatio: {
      Protein: {
        Grams: string;
        Percentage: string;
      };
      Fats: {
        Grams: string;
        Percentage: string;
      };
      Carbohydrates: {
        Grams: string;
        Percentage: string;
      };
    };
  };
};

type GroceryCategory = {
  CategoryName: string;
  GroceryItems: GroceryItem[];
};

type GroceryItem = {
  GroceryItemName: string;
  SimilarNames: string[];
  Benefits: string;
  EssentialNutrients: string[];
  GroceryItem_ImageUrl: string;
};

type GroceryData = {
  GroceryCategories: GroceryCategory[];
};

type MealPlan = {
  userName: string;
  mealPlan: MealPlanDetails;
};

type MealPlanDetails = {
  UserMeals: UserMeal[];
};

type UserMeal = {
  MealName: string;
  MealType: string[];
  PreparationSkill: string;
  MoodSuitability: string[];
  Tags: string[];
  Macronutrients: Macronutrients;
  Macronutrients_Pourcentage: MacronutrientsPercentage;
  Micronutrients: string[];
  ServingSize: string;
  Ingredients: string[];
  Recipe: string;
  mealRecipeBreakdown: MealRecipeBreakdown;
  MealImage: string;
  MealBackgroundColor: string;
};

type Macronutrients = {
  Proteins: string;
  Carbohydrates: string;
  Fats: string;
  Calories: string;
};

type MacronutrientsPercentage = {
  ProteinPercentage: string;
  CarbsPercentage: string;
  FatsPercentage: string;
};

type MealRecipeBreakdown = {
  NameOfTheMeal: string;
  Introduction: string;
  Ingredients: string;
  ServingText: string;
  DetailedCookingInstructions: string;
  AppliancesAndTools: string;
  MealTimingRecommendations: string;
  Macronutrients_Section: string;
  Key_Micronutrients: string;
  Health_Benefits: string;
  Conclusion: string;
};

type FeedbackData = {
  rating: number;
  like: string;
  improvement: string;
};


type GuideType = "goals" | "hydration" | "macrotargets" | "micronutrition" | "guthealth";

declare module '@heroicons/react/solid' {
  export const StarIcon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
  // Declare other icons similarly if needed
}