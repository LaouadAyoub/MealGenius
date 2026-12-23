import { useQuery } from "@tanstack/react-query";
import { getVersion } from "~/services/dashboard/dashboard.service";

export const VERSION_QUERY_KEY = "version";

// export const useVersion = ({ disabled }: { disabled: boolean }) => {
//   return useQuery({
//     queryKey: [VERSION_QUERY_KEY],
//     queryFn: () => {
//       return getVersion();
//     },
//     refetchInterval: disabled ? 1000 * 60 * 60 * 6 : 10000,
//   });
// };

export const useVersion = ({ disabled }: { disabled: boolean }) => {
  return useQuery({
    queryKey: [VERSION_QUERY_KEY],
    queryFn: () => getVersion(),
    refetchInterval: disabled ? 1000 * 60 * 60 * 6 : 10000,
    retry: (failureCount, error: any) => {
      // Don't retry on 401 errors
      if (error?.response?.status === 401) return false;
      return failureCount < 3;
    },
  });
};