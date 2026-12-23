export type UserDashboard = {
  FirstName: string;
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

export type Version = {
  UserName: string;
  DashboardVersion: number;
  MealPlanVersion: number;
  GroceryListVersion: number;
  MealsImagesVersion: number;
  DashboardWaitingTime: string;
  MealplanWaitingTime: string;
  GroceryListWaitingTime: string;
};
