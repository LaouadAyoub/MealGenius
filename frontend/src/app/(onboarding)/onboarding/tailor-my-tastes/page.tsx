import Link from "next/link";
import StyledBgContainer from "~/components/ui/Style-bg-container";
import { buttonVariants } from "~/components/ui/button";
import { Illustrations } from "~/components/ui/illustrations";

const TailorTastesPage = () => {
  return (
    <div className="md:mx-10 flex h-full flex-col px-6 text-[#1D283B]">
      <div className="flex flex-col items-center gap-7 ">
        <Illustrations.discoveringYou />
        <div className="text-center font-plus-jakarta">
          <h1 className="text-[28px] font-bold">Welcome to Your Food Adventure!</h1>


          <StyledBgContainer>
            <p className="mt-3 text-lg">
              Get your personalized cookbook with healthy, delicious recipes that match your taste and are easy to make.
            </p>
          </StyledBgContainer>

        </div>
      </div>
      <div className="mt-auto">
        <Link
          href="/onboarding/tailor-my-tastes/steps"
          className={buttonVariants({
            className: "w-full items-center gap-2 !font-bold",
            variant: "default",
            size: "lg",
          })}
        >
          Start
        </Link>
      </div>
    </div>
  );
};

export default TailorTastesPage;
