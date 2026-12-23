import Image from "next/image";
import Link from "next/link";
import React from "react";
import StyledBgContainer from "~/components/ui/Style-bg-container";
import { Button, buttonVariants } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";

const DiscoveringYouPage = () => {
  return (
    <div className="flex h-full flex-col ">
      <div className=" flex flex-col items-center gap-1 md:gap-5">
        <Illustrations.discoveringYou />
        <div className="text-center font-plus-jakarta">
          <h1 className="text-[28px] font-bold">Let&apos;s personalize your plan! 🙌</h1>
          <StyledBgContainer>
            <p className="mt-3 text-lg">
              <strong>We&apos;re excited</strong> to get to know the <strong>real you🤗</strong>
            </p>

            <p><strong>Your answers</strong> will be our <strong>secret ingredient</strong> to crafting <strong>meals</strong> that match <strong>you✨</strong></p>
          </StyledBgContainer>
        </div>
      </div>
      <div className="mt-auto m-6">
        <Link
          className={buttonVariants({
            className: "w-full px-5 items-center gap-5 !font-bold",
            size: "lg",
            variant: "default",
          })}
          href="/onboarding/discovering-you/steps"
        >
          Continue
          <Icons.arrowRight />
        </Link>
      </div>
    </div>
  );
};

export default DiscoveringYouPage;
