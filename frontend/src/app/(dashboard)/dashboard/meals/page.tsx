import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import MealsList from "~/components/dashboard/meals-list";
import { prefetchMealRecipe } from "~/hooks/dashboard/useMealRecipe";

const MealsPage = async () => {
  const queryClient = new QueryClient();
  await prefetchMealRecipe(queryClient);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <MealsList />
    </HydrationBoundary>
  );
};

export default MealsPage;
