import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import type { FC } from "react";
import Guides from "~/components/dashboard/guides";
import { prefetchDashboard } from "~/hooks/dashboard/useDashboard";

type GuidePageProps = {
  params: {
    guide: string;
  };
};

const GuidePage: FC<GuidePageProps> = async ({ params }) => {
  const queryClient = new QueryClient();
  await prefetchDashboard(queryClient);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Guides guide={params.guide as GuideType} />
    </HydrationBoundary>
  );
};

export default GuidePage;
