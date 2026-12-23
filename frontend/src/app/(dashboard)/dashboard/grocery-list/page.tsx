import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import GroceryList from "~/components/dashboard/grocery-list";
import { prefetchGroceryList } from "~/hooks/dashboard/useGroceryList";


const GroceryListPage = async () => {
  const queryClient = new QueryClient();
  await prefetchGroceryList(queryClient);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <GroceryList />
    </HydrationBoundary>
  );
};

export default GroceryListPage;
