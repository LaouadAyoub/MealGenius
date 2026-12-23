import Link from "next/link";
import { buttonVariants } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";
import { InfiniteMovingCards } from "~/components/ui/infinite-moving-cards";
import { TestimonialSection } from "~/components/testimonials/testimonial-section";
import { DashboardPreview } from "~/components/ui/dashboard-preview";
import { ReasonsSection } from "~/components/ui/reasons-section";

const slider = [
  {
    id: 1,
    text: (
      <p>
        Every meal here is <strong>crafted just for you</strong>, designed to
        align with your personal <strong>health</strong> goals.
      </p>
    ),
  },
  {
    id: 2,
    text: (
      <p>
        We bring it all together in one place,
        <strong>personalized </strong>meal plans, <strong> essential nutrition knowledge</strong>, and health tips
      </p>
    ),
  },
  {
    id: 3,
    text: (
      <p>
        Discover how eating the right food can be a{" "}
        <strong>delicious way to achieve your goals</strong> , armed with
        insights and guidance every step of the way.
      </p>
    ),
  },
];

export default async function Home() {
  return (
    <main className="relative flex flex-1 flex-col items-center justify-between">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col items-center gap-10 px-5">
          <Illustrations.brainChef />
          {/* Temporarily hidden welcome section
          <h1 className="text-[28px] font-bold leading-5">
            Welcome to MealGenius
          </h1>
        </div>*/}
        <div className="flex w-full max-w-[375px] items-center overflow-hidden font-plus-jakarta md:max-w-3xl">
          <InfiniteMovingCards items={slider} direction="left" speed="fast" />
        </div>
      </div>
      </div>
      {/* <ReasonsSection /> */}
      <DashboardPreview />
      {/* <TestimonialSection /> */}
      <div className="h-12" />
      <div className="sticky bottom-0 left-0 w-full bg-white p-3 shadow-lg md:px-10">
        <Link
          href="/onboarding/tailor-my-tastes"
          className={buttonVariants({
            variant: "default",
            size: "lg",
            className: "w-full gap-3 !font-bold",
          })}
        >
          Get Started
          <Icons.arrowRight />
        </Link>
      </div>
    </main>
  );
}
