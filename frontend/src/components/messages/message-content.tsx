'use client'

import Link from "next/link";
import { buttonVariants } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";

export default function MessageContent() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-between">
      <div className="flex h-full flex-col px-6">
        <div className="flex flex-col items-center text-center">
          <div className="">
            <Icons.logo />
          </div>

          {/* Updated Main Heading */}
          <h1 className="text-2xl font-bold text-[#1D283B] mt-5">
            MealGenius makes it easy to achieve your health goals
          </h1>

          {/* Updated Cards Container */}
          <div className="w-full max-w-2xl mt-12 space-y-6">
            {/* Updated First Card */}
            <div className="rounded-3xl bg-[#FFF6F1] border border-[#FFEBE0] p-8">
              <div className="flex flex-col items-center gap-4">
                <Icons.clock className="size-12 text-[#1D283B]" />
                <div>
                  <p className="text-xl font-bold text-[#1D283B]">
                    Quick & Easy Recipes, Right on Time!
                  </p>
                  <p className="text-[#1D283B]/80 mt-2">
                    Hand-picked, easy to make recipes tailored to your unique goals, and dietary needs.
                  </p>
                </div>
              </div>
            </div>

            {/* Updated Second Card */}
            <div className="rounded-3xl bg-[#FFF6F1] border border-[#FFEBE0] p-8">
              <div className="flex flex-col items-center gap-4">
                <Icons.groceryListCheckout className="size-12 text-[#1D283B]" />
                <div>
                  <p className="text-xl font-bold text-[#1D283B]">
                    Grocery shopping made smarter
                  </p>
                  <p className="text-[#1D283B]/80 mt-2">
                    Organized, educational shopping lists save you time while teaching you about the ingredients fueling your success.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Updated Navigation Button Container with transparency */}
      <div className="sticky bottom-0 left-0 w-full backdrop-blur-md bg-white/70 p-3 shadow-lg">
        <Link
          href="/onboarding/nutrition-goals/steps"
          className={buttonVariants({
            variant: "default",
            size: "lg",
            className: "w-full gap-3 !font-bold",
          })}
        >
          Continue
          <Icons.arrowRight />
        </Link>
      </div>
    </main>
  );
}