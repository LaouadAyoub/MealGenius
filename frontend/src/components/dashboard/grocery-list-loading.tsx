import React, { FC } from "react";
import { Version } from "~/services/dashboard/type";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Icons } from "../ui/icons";
import { Illustrations } from "../ui/illustrations";
import Link from "next/link";

const GroceryListLoading: FC<Partial<Version>> = ({
  GroceryListWaitingTime,
}) => {
  return (
    <div className="flex size-full flex-col gap-3 md:gap-5 pt-2">
      <div className="mx-6 flex max-w-full flex-col items-center justify-center gap-3 md:gap-5 rounded-2xl border border-[#FF6A1714] bg-[#FF6A1714] p-4
                        md:px-4 md:py-0">
        <div className="flex w-full items-center gap-4">
          <Icons.loading className="size-5 animate-spin" />
          <p className="w-full font-bold">Retreiving your grocery list 🛒</p>
        </div>
        <Illustrations.groceryListLoading />
        <p className="text-center">
          Your custom grocery list will be
          <br /> <strong>popping up shortly</strong>, and your shopping <br />
          experience is about to get a whole{" "}
          <strong>
            lot
            <br /> simpler
          </strong>
        </p>
        <div className="relative overflow-hidden w-full max-w-md mx:10">
          <p className="marquee-text whitespace-nowrap font-bold italic text-[#1D283B]">
            Estimated waiting time is about {GroceryListWaitingTime}...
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

export default GroceryListLoading;
