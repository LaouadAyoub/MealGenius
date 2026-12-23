"use client";

import { FC, useEffect, useState } from "react";
import DailyTargets from "./daily-targets";
import NutritionGuides from "./nutrition-guides";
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

      <div className="mt-6"><NutritionGuides /></div>
    </div>
  );
};

export default Dashboard;
