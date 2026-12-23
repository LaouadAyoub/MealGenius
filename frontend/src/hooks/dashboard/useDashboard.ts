import { QueryClient, useQuery } from "@tanstack/react-query";
import { getDashboardDetails } from "~/services/dashboard/dashboard.service";
import { UserDashboard } from "~/services/dashboard/type";

export const DASHBOARD_MUTATION_ID = "dashboard";

export const useDashboard = ({ disabled }: { disabled: boolean }) => {
  return useQuery({
    queryKey: [DASHBOARD_MUTATION_ID],
    queryFn: () => {
      return getDashboardDetails();
    },
    enabled: !disabled,
  });
};

export const prefetchDashboard = (queryClient: QueryClient) => {
  return queryClient.prefetchQuery<UserDashboard>({
    queryKey: [DASHBOARD_MUTATION_ID],
    queryFn: () => {
      return getDashboardDetails();
    },
  });
};
