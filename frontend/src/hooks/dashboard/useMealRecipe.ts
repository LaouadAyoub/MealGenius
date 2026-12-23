import { QueryClient, useQuery } from "@tanstack/react-query";
import { getMealRecipe } from "~/services/dashboard/dashboard.service";

export const MEAL_RECIPE_MUTATION_ID = "meal-recipe";

export const useMealRecipe = ({ disabled }: { disabled: boolean }) => {
  return useQuery({
    queryKey: [MEAL_RECIPE_MUTATION_ID],
    queryFn: () => {
      return getMealRecipe();
    },
    enabled: !disabled,
  });
};

export const prefetchMealRecipe = (queryClient: QueryClient) => {
  return queryClient.prefetchQuery<MealPlan>({
    queryKey: [MEAL_RECIPE_MUTATION_ID],
    queryFn: () => {
      return getMealRecipe();
    },
  });
};
