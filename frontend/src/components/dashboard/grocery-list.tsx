"use client";
import { useEffect, useState, type FC } from "react";
import GroceryCard from "./grocery-card";
import { ScrollArea, ScrollBar } from "~/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "~/components/ui/tabs";
import { useGroceryList } from "~/hooks/dashboard/useGroceryList";
import { useVersion } from "~/hooks/dashboard/useVersion";
import GroceryListLoading from "./grocery-list-loading";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Icons } from "../ui/icons";

function replaceUnderscoresWithSpaces(text: string): string {
  return text?.replace(/_/g, " ");
}

const GroceryList: FC = () => {
  const [disabled, setDisabled] = useState(false);
  const [currentVersion, setCurrentVersion] = useState(0);
  const { data: version } = useVersion({ disabled });
  const { data, isLoading } = useGroceryList({
    disabled: !disabled,
  });
  const [tab, setTab] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (version && version?.GroceryListVersion !== currentVersion) {
      setDisabled(true);
      setCurrentVersion(version?.GroceryListVersion);
    }
  }, [currentVersion, version]);

  useEffect(() => {
    if (data?.GroceryCategories) {
      setTab(data?.GroceryCategories[0]?.CategoryName);
    }
  }, [data, setTab]);

  if (currentVersion === 0) return <GroceryListLoading {...version} />;

  return (
    <div className="px-5 pb-28">
      <div className="flex items-center justify-between">
        <h1 className="font-plus-jakarta text-xl font-bold">Grocery list</h1>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark className="size-5" />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
          <div>
            <p>This <strong>Grocery List</strong> equips you with all the essentials to <strong>prepare the full range of meals</strong> we&apos;ve proposed in your personalized plan.</p>
          </div>
          </PopoverContent>
        </Popover>
      </div>
      <Tabs value={tab} >
        <ScrollArea className="whitespace-nowrap rounded-md">
          {isLoading ? (
            <div className="flex gap-2">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="flex h-[80px] w-[125px] animate-pulse flex-col items-start justify-between rounded-xl border border-black bg-gray-200"
                ></div>
              ))}
            </div>
          ) : (
            <TabsList className="py-2 mb-4">
              {data?.GroceryCategories.map((category) => {
                return (
                  <TabsTrigger
                    key={category.CategoryName}
                    value={category.CategoryName}
                    onClick={() => setTab(category.CategoryName)}
                    className="flex h-[80px] w-[125px] flex-col items-start justify-between"
                  >
                    <span className="whitespace-normal text-left">
                      {replaceUnderscoresWithSpaces(category.CategoryName)}
                    </span>
                  </TabsTrigger>
                );
              })}
            </TabsList>
          )}
          <ScrollBar className="bg-[#FAF4F1] mt-2 mb-2" orientation="horizontal" />
        </ScrollArea>

        {data?.GroceryCategories.map((category) => (
          <TabsContent
            key={category.CategoryName}
            value={category.CategoryName}
            className="mt-0 flex flex-col gap-3"
          >
            {category.GroceryItems.map((item) => (
              <GroceryCard
                key={item.GroceryItemName}
                name={item.GroceryItemName}
                image={item.GroceryItem_ImageUrl}
                nutrients={item.EssentialNutrients}
                description={item.Benefits}
              />
            ))}
          </TabsContent>
        ))}
      </Tabs>
    </div>
  );
};

export default GroceryList;
