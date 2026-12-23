import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import { Metadata } from "next";
import React from "react";
import Dashboard from "~/components/dashboard/dashboard";

import { prefetchDashboard } from "~/hooks/dashboard/useDashboard";

export const metadata: Metadata = {
  title: "Dashboard",
};

const DashboardPage = async () => {
  const queryClient = new QueryClient();
  await prefetchDashboard(queryClient);
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Dashboard />
    </HydrationBoundary>
  );
};

export default DashboardPage;
