import Link from "next/link";
import StyledBgContainer from "~/components/ui/Style-bg-container";
import { buttonVariants } from "~/components/ui/button";
import { Illustrations } from "~/components/ui/illustrations";

const NutritionGoalsPage = () => {
  return (
    <div className="md:my-10 flex h-full flex-col px-6 text-[#1D283B]">
      <div className="md:mt-10 mt-2 flex flex-col items-center gap-4 md:gap-8">
        <Illustrations.goal />
        <div className="font-plus-jakarta text-center">
          <h1 className="text-[22px] md:text-[28px] font-bold">
            Welcome to Your Nutritional Blueprint! 🌟
          </h1>
          <StyledBgContainer>
            <p className="my-2 md:my-3 text-lg">
            Dive into a <strong>tailored journey</strong> where <strong>each meal</strong> aligns with your <strong>goals🎯</strong>.
            <br></br>We&apos;re here to <strong>craft a plan</strong> that <strong>fuels your ambitions</strong> and <strong>nurtures your health💪</strong>. <br></br>Let&apos;s set <strong>meaningful goals</strong> for your <strong>wellness melody🎶</strong>.
            </p>
          </StyledBgContainer>
        </div>
      </div>
      <div className="mt-auto">
        <Link
          href="/onboarding/nutrition-goals/steps"
          className={buttonVariants({
            className: "w-full items-center gap-2 !font-bold",
            variant: "default",
            size: "lg",
          })}
        >
          Begin Crafting My Goals 🛠️
        </Link>
      </div>
    </div>
  );
};

export default NutritionGoalsPage;
