"use client";

import { FC, useEffect, useState } from "react";
import {
  Popover,
  PopoverTrigger,
  PopoverContent,
} from "~/components/ui/popover";
import { Icons } from "~/components/ui/icons";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/components/ui/tabs";
import Guide from "./guide";
import { useDashboard } from "~/hooks/dashboard/useDashboard";
import { cn } from "~/lib/utils";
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
      <div className="flex items-center justify-between">
        <h1 className="font-plus-jakarta text-xl font-bold">Daily Targets</h1>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark className="size-5" />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
          <div>
            {/* <p>Hello <strong>{data?.FirstName}</strong>, </p> */}
            <p>This section provides a starting point for your daily nutrition and hydration targets:</p>
            <ul>
              <li>
                <strong>Daily Nutritional Needs</strong>: Outlines your calorie goal and the suggested distribution of macronutrients (proteins, carbs, and fats) based on your health goals.
              </li>
              <li>
                <strong>Daily Hydration Needs</strong>: Indicates a target for daily water intake to maintain hydration and promote health.
              </li>
            </ul>
            <p>These are objectives to help guide your intake. Remember to <strong>listen to your body</strong> and adjust as needed for your comfort and well-being.</p>
          </div>
          </PopoverContent>
        </Popover>
      </div>

      <Tabs defaultValue="macros" className="mt-4">
        <TabsList>
          <TabsTrigger value="macros">Macros</TabsTrigger>
          <TabsTrigger value="water">Water</TabsTrigger>
        </TabsList>
        <TabsContent value="macros" className="mt-4">
          <div className="flex w-full flex-col self-stretch">
            <div
              className={cn(
                "flex w-full items-center justify-center rounded-xl border-2 border-solid border-orange-500/10 bg-orange-500/10 px-16 py-6",
                {
                  "animate-pulse border-gray-300 bg-gray-200": isDashboardLoading,
                },
              )}
            >
              <div
                className={cn("flex gap-2", {
                  "opacity-0": isDashboardLoading,
                })}
              >
                <div className="flex w-fit items-center justify-between gap-0.5 rounded-full bg-[#C94324] px-2 py-1 text-xs font-medium text-white">
                  <Icons.flame className="size-4" />
                  <span>Calories</span>
                </div>
                <div className="my-auto flex gap-1 font-bold text-slate-800">
                  <div className="grow text-lg leading-6">
                    {data?.JsonUserKeyInfos.TotalCaloricNeed}{" "}
                  </div>
                  <div className="my-auto grow text-xs leading-6">kcal</div>
                </div>
              </div>
            </div>
            <div className="mt-2 flex gap-2">
              <div
                className={cn(
                  "flex w-full flex-col items-center justify-center rounded-xl border-2 border-solid  border-orange-500/10 bg-orange-500/10 px-2 py-4",
                  {
                    "animate-pulse border-gray-300 bg-gray-200": isDashboardLoading,
                  },
                )}
              >
                <div
                  className={cn("flex flex-col justify-center gap-2", {
                    "opacity-0": isDashboardLoading,
                  })}
                >
                  <div className="flex gap-1 self-center px-1 font-bold text-slate-800">
                    <div className="grow text-lg leading-6">
                      {data?.JsonUserKeyInfos.MacronutrientRatio.Protein.Grams}
                    </div>
                    <div className="my-auto text-xs leading-6">g</div>
                  </div>
                  <div className="flex w-fit items-center justify-between gap-0.5 rounded-full bg-[#222B45] px-2 py-1 text-xs font-medium text-white">
                    <span>
                      Protein{" "}
                      {
                        data?.JsonUserKeyInfos.MacronutrientRatio.Protein
                          .Percentage
                      }
                      %
                    </span>
                  </div>
                </div>
              </div>
              <div
                className={cn(
                  "flex w-full flex-col items-center justify-center rounded-xl border-2 border-solid  border-orange-500/10 bg-orange-500/10 px-2 py-4",
                  {
                    "animate-pulse border-gray-300 bg-gray-200": isDashboardLoading,
                  },
                )}
              >
                <div
                  className={cn("flex flex-col justify-center gap-2 ", {
                    "opacity-0": isDashboardLoading,
                  })}
                >
                  <div className="flex gap-1 self-center px-1 font-bold text-slate-800">
                    <div className="grow text-lg leading-6">
                      {
                        data?.JsonUserKeyInfos.MacronutrientRatio.Carbohydrates
                          .Grams
                      }
                    </div>
                    <div className="my-auto text-xs leading-6">g</div>
                  </div>
                  <div className="flex w-fit items-center justify-between gap-0.5 rounded-full bg-[#C6802D] px-2 py-1 text-xs font-medium text-white">
                    <span>
                      Carbs{" "}
                      {
                        data?.JsonUserKeyInfos.MacronutrientRatio.Carbohydrates
                          .Percentage
                      }
                      %
                    </span>
                  </div>
                </div>
              </div>
              <div
                className={cn(
                  "flex w-full flex-col items-center justify-center rounded-xl border-2 border-solid  border-orange-500/10 bg-orange-500/10 px-2 py-4",
                  {
                    "animate-pulse border-gray-300 bg-gray-200": isDashboardLoading,
                  },
                )}
              >
                <div
                  className={cn("flex flex-col justify-center gap-2", {
                    "opacity-0": isDashboardLoading,
                  })}
                >
                  <div className="flex gap-1 self-center px-1 font-bold text-slate-800">
                    <div className="text-lg leading-6">
                      {data?.JsonUserKeyInfos.MacronutrientRatio.Fats.Grams}
                    </div>
                    <div className="my-auto text-xs leading-6">g</div>
                  </div>
                  <div className="flex w-fit items-center justify-between gap-0.5 rounded-full bg-[#E5AA00] px-2 py-1 text-xs font-medium text-white">
                    <span>
                      Fats{" "}
                      {
                        data?.JsonUserKeyInfos.MacronutrientRatio.Fats
                          .Percentage
                      }
                      %
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>
        <TabsContent value="water" className="mt-4">
          <div className="flex gap-2 rounded-xl border border-[#99DAFF]/30 bg-[#99DAFF]/25 p-4 ">
            <div>
              <Icons.water />
            </div>
            <div className="flex flex-col gap-4 p-4 text-sm">
              <span className="leading-4 text-[#383E60]/60">
                {data?.FirstName ?? "Hey"}, make sure to drink some water
              </span>
              <div className="leading-4">
                <span className="text-3xl font-bold leading-4">
                  {data?.JsonUserKeyInfos.WaterIntake}
                </span>{" "}
              </div>
            </div>
          </div>
        </TabsContent>
      </Tabs>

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
