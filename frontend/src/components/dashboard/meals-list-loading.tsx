import React, { FC } from "react";
import { Version } from "~/services/dashboard/type";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Icons } from "../ui/icons";
import { InfiniteMovingCardsLoading } from "../ui/infinite-moving-cards-loading";
import { Illustrations } from "../ui/illustrations";
import Link from "next/link";

const MealsListLoading: FC<Partial<Version>> = ({ MealplanWaitingTime }) => {
  return (
    <div className="flex size-full flex-col gap-3 md:gap-5 pt-2">
      <div className="mx-4 flex max-w-full flex-col items-center justify-center md:gap-5 rounded-2xl border border-[#FF6A1714] bg-[#FF6A1714] md:px-4 md:py-6">
        <div className="flex w-full items-center gap-4">
          <Icons.loading className="size-5 animate-spin" />
          <p className="w-full font-bold">
            Great things are simmering in the MealGenius kitchen! 👨‍🍳
          </p>
        </div>
        <Illustrations.mealsLoading />
        <p className="text-center">
          <strong>Thank you</strong> for seasoning your patience.
          <br /> <strong>We&apos;re cooking up</strong> something{" "}
          <strong>special</strong> <br /> just for <strong>you</strong> !
        </p>
        <div className="relative overflow-hidden w-full max-w-md mx:10">
          <p className="marquee-text whitespace-nowrap font-bold italic text-[#1D283B]">
            Estimated waiting time is about {MealplanWaitingTime}...
          </p>
          <style jsx>{`
            @keyframes marquee {
              from {
                transform: translateX(100%);
              }
              to {
                transform: translateX(-100%);
              }
            }
            .marquee-text {
              display: inline-block;
              animation: marquee 10s linear infinite;
            }
          `}</style>
        </div>
      </div>
      <div>
        <Link
          href="/dashboard"
          className="flex max-w-full gap-3 md:gap-5 mx-4 bg-[#FAF4F1] border-[#000000] rounded-2xl border px-4 py-3 transition-all duration-300 hover:border-black"
        >
          <Icons.arrowLeft />
          <div>
            <p className="font-bold">While waiting,</p>
            <p className="text-sm">
              Check out the personalized guides we prepared for you!
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default MealsListLoading;
