import { QueryClient, useQuery } from "@tanstack/react-query";
import { getGroceryList } from "~/services/dashboard/dashboard.service";

export const GROCERY_LIST_MUTATION_ID = "grocery-list";

export const useGroceryList = ({ disabled }: { disabled: boolean }) => {
  return useQuery({
    queryKey: [GROCERY_LIST_MUTATION_ID],
    queryFn: () => {
      return getGroceryList();
    },
    enabled: !disabled,
  });
};

export const prefetchGroceryList = (queryClient: QueryClient) => {
  return queryClient.prefetchQuery<GroceryData>({
    queryKey: [GROCERY_LIST_MUTATION_ID],
    queryFn: () => {
      return getGroceryList();
    },
  });
};
