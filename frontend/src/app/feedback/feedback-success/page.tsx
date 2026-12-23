import { FC } from "react";
import React from 'react';
import FeedbackScreen from "~/components/dashboard/feedback";
import Link from "next/link";
import { Icons } from "~/components/ui/icons";
import StyledBgContainer from "~/components/ui/Style-bg-container";
import { Illustrations } from "~/components/ui/illustrations";

const FeedbackSubmittedPage: FC = () => {
  return (
    <main className="flex h-full flex-col">
    <div className="flex flex-col items-center gap-5 rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 py-3 text-center m-6 ">
        <h1 className="font-plus-jakarta text-xl font-bold text-[#1D283B]">THANK YOU!</h1>
        <Illustrations.brainPleedingFace />
        <h1 className="font-plus-jakarta text-base  text-[#1D283B]">Your feedback is invaluable to us. <br></br> <strong>Thank you for helping Meal Genius evolve!</strong></h1>
    </div>
    </main>
  );
};

export default FeedbackSubmittedPage;
