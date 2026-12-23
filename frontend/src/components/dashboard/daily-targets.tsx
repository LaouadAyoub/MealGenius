import { Popover, PopoverTrigger, PopoverContent } from "~/components/ui/popover";
import { Icons } from "~/components/ui/icons";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "~/components/ui/tabs";
import type { UserDashboard } from "~/services/dashboard/type";

export default function DailyTargets({ data }: { data?: Pick<UserDashboard, "FirstName" | "JsonUserKeyInfos"> }) {
  return (
    <section aria-label="Daily targets">
      <div className="flex items-center justify-between">
        <h2 className="font-plus-jakarta text-xl font-bold">Daily Targets</h2>
        <Popover>
          <PopoverTrigger aria-label="About daily targets">
            <Icons.questionMark className="size-5" />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
          <div>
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
              className="flex w-full items-center justify-center rounded-xl border-2 border-solid border-orange-500/10 bg-orange-500/10 px-4 py-6"
            >
              <div
                className="flex gap-2"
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
                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-solid  border-orange-500/10 bg-orange-500/10 px-2 py-4"
              >
                <div
                  className="flex flex-col justify-center gap-2"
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
                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-solid  border-orange-500/10 bg-orange-500/10 px-2 py-4"
              >
                <div
                  className="flex flex-col justify-center gap-2"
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
                className="flex w-full flex-col items-center justify-center rounded-xl border-2 border-solid  border-orange-500/10 bg-orange-500/10 px-2 py-4"
              >
                <div
                  className="flex flex-col justify-center gap-2"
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
    </section>
  );
}
