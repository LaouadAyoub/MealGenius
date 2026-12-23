"use client";

import { FC, useEffect, useState } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "~/components/ui/popover";
import { Icons } from "~/components/ui/icons";
import DailyTargets from "./daily-targets";
import Guide from "./guide";
import { useDashboard } from "~/hooks/dashboard/useDashboard";
import { useVersion } from "~/hooks/dashboard/useVersion";
import DashboardLoading from "./dashboard-loading";
import { useRouter } from 'next/navigation';
import axios, { AxiosError } from 'axios';  // Import AxiosError
import Cookies from 'js-cookie';

const Dashboard: FC = () => {
  const [disabled, setDisabled] = useState(false);
  const [currentVersion, setCurrentVersion] = useState(0);
  const router = useRouter();
  type ApiError = Error & { response?: { status: number } };
  const {
    data: version,
    isLoading: isVersionLoading,
    isError: isVersionError,
    error: versionError
  } = useVersion({ disabled });

  const {
    data,
    isLoading: isDashboardLoading,
    isError: isDashboardError,
    error: dashboardError
  } = useDashboard({ disabled: !disabled });

  useEffect(() => {
    if (version && version?.DashboardVersion !== currentVersion) {
      setDisabled(true);
      setCurrentVersion(version?.DashboardVersion);
    }
  }, [currentVersion, version]);

  useEffect(() => {
    const handle401Error = async () => {
      if (
        (versionError as AxiosError)?.response?.status === 401 ||
        (dashboardError as AxiosError)?.response?.status === 401
      ) {
        try {
          Cookies.remove('AuthToken', { path: '/' });
          await axios.post('/api/auth/logout');
          router.push('/login-email');
        } catch (error) {
          console.error('Failed to logout:', error);
        }
      }
    };
    handle401Error();
  }, [versionError, dashboardError, router]);


  if (isVersionError || isDashboardError) {
    return (
      <div className="p-4 text-red-500">
        An error occurred. Please try logging in again.
      </div>
    );
  }

  if (isVersionLoading || isDashboardLoading || currentVersion === 0) {
    return <DashboardLoading {...version} />;
  }
  return (
    <div className="px-5 pb-28">
      <DailyTargets data={data} />

      <div className="mt-6 flex items-center justify-between">
        <h1 className="font-plus-jakarta text-xl font-bold">Nutrition Guides</h1>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark className="size-5" />
          </PopoverTrigger>
          <PopoverContent align="end" >
          <div>
            <p>Your MealGenius guides offer <strong>customized advice</strong> to help you meet your health goals:</p>
            <ul>
              <li><strong>Goals</strong>: Strategies for achieving your specific nutritional targets.</li>
              <li><strong>Hydration</strong>: Guidance on water intake for optimal health.</li>
              <li><strong>Macronutrition</strong>: Balanced proportions of proteins, fats, and carbs tailored for your energy needs.</li>
              <li><strong>Micronutrition</strong>: Essential vitamins and minerals to complement your diet.</li>
            </ul>
            <p>Each guide is <strong>personalized</strong> to support your individual health journey.</p>
          </div>
          </PopoverContent>
        </Popover>
      </div>

      <div className="mt-4 flex flex-col gap-3 ">
        <Guide
          title="Goals"
          description="A full detailed guide for you on how to reach your nutrition goals"
          icon="goals"
          href="/dashboard/guides/goals"
        />
        <Guide
          title="Hydration"
          description="Stay fluid with hydration strategies for health"
          icon="hydration"
          href="/dashboard/guides/hydration"
        />
        <Guide
          title="Macronutrition targets"
          description="Find your perfect mix of proteins, fats, and carbs for daily vitality"
          icon="target"
          href="/dashboard/guides/macrotargets"
        />
        <Guide
          title="Micronutrition"
          icon="micronutrients"
          description="Optimize your well-being with essential vitamins and minerals"
          href="/dashboard/guides/micronutrition"
        />
        <Guide
          title="Gut Health"
          description="A detailed guide to improve your gut health"
          icon="gutHealth"
          href="/dashboard/guides/guthealth"
        />
      </div>
    </div>
  );
};

export default Dashboard;
