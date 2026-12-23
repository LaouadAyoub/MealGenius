import Link from "next/link";
import StyledBgContainer from "~/components/ui/Style-bg-container";
import { buttonVariants } from "~/components/ui/button";
import { Illustrations } from "~/components/ui/illustrations";

const FinalizeProfilePage = () => {
  return (
    <div className="md:mx-10 flex h-full flex-col px-6 text-[#1D283B]">
      <div className="flex flex-col items-center gap-7">
        <Illustrations.nutritionGoalsCongratulations />
        <div className="text-center font-plus-jakarta">
          <h1 className="text-[28px] font-bold">🎉 Let&apos;s Make It Official!</h1>

          <StyledBgContainer>
            <p className="mt-3 text-lg">
              You&apos;ve shared your tastes, goals, and journey with us.
              <br />
              Now, let&apos;s create your personalized MealGenius profile
              <br />
              and bring your perfect meal plan to life! ✨
            </p>
          </StyledBgContainer>
        </div>
      </div>
      <div className="mt-auto">
        <Link
          href="/onboarding/finalize-profile/steps"
          className={buttonVariants({
            className: "w-full items-center gap-2 !font-bold",
            variant: "default",
            size: "lg",
          })}
        >
          Complete My Profile
        </Link>
      </div>
    </div>
  );
};

export default FinalizeProfilePage;