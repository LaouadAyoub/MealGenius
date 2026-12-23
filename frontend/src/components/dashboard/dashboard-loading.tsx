import React, { FC } from "react";
import { Version } from "~/services/dashboard/type";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Icons } from "../ui/icons";
import { InfiniteMovingCardsLoading } from "../ui/infinite-moving-cards-loading";
import { Illustrations } from "../ui/illustrations";

const slider = [
  {
    id: 1,
    text: (
      <p>Did you know that <strong>avocados</strong> are packed with <strong>good fats</strong>
       that can help improve concentration? 🥑 Their <strong>omega-3 fatty acids</strong> are just what the brain loves for a focused day!</p>
    ),
  },
  {
    id: 2,
    text: (
      <p><strong>Magnesium</strong> helps relax your muscles and your mind. It&apos;s like a natural
      <strong>chill pill</strong> hidden in your greens and nuts!</p>
    ),
  },
  {
    id: 3,
    text: (
      <p><strong>Berries</strong> aren&apos;t just delicious, they&apos;re also brain food! They contain <strong>antioxidants</strong> known to boost brain function and memory.
      🍓 A berry good reason to include them in your snacks!</p>
    ),
  },
  {
    id: 4,
    text: (
        <p><strong>Broccoli</strong> is the tree-shaped superhero of the vegetable world, filled with <strong>antioxidants</strong> and <strong>vitamin K</strong>, which is known to support <strong>brain health</strong> and <strong>cognitive function</strong>. It&apos;s like eating a little forest of brainpower.</p>
    ),
  },
  {
    id: 5,
    text: (
        <p><strong>Nuts and seeds</strong> are the brain&apos;s snack of choice, packed with <strong>omega-3 fatty acids</strong>, <strong>antioxidants</strong>, and <strong>minerals</strong>. They&apos;re like natures way of saying, Keep your brain in check, and enjoy this tasty treat</p>
),
  },
];

const DashboardLoading: FC<Partial<Version>> = ({ DashboardWaitingTime }) => {
  return (
    <div className="flex size-full flex-col gap-3 md:gap-5 pt-2">
      <div className="mx-6 flex max-w-full  flex-col items-center justify-center md:gap-5 rounded-2xl border border-[#FF6A1714] bg-[#FF6A1714] p-3 md:px-4">
        <div className="flex w-full items-center">
          <Icons.loading className="size-5 animate-spin" />
          <p className="w-full font-bold">Shaping Up Your Dashboard! 🔧</p>
        </div>
        <Illustrations.dashboardLoading />
        <p className="text-center">
          <strong />
          Your <strong>dashboard</strong> will be ready very
          <br /> soon. While you wait, why not learn
          <br /> some <strong>cool facts</strong> about <strong>food</strong>
        </p>
        <p className="marquee-text whitespace-nowrap font-bold italic text-[#1D283B]">
            Estimated waiting time is about {DashboardWaitingTime}...
          </p>
      </div>
      <InfiniteMovingCardsLoading
        items={slider}
        direction="left"
        speed="slow"
        pauseOnHover={false}
      />
    </div>
  );
};

export default DashboardLoading;
