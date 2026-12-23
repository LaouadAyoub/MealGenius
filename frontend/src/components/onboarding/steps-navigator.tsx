"use client";
import React from "react";
import { Icons } from "../ui/icons";
import { CurrentStep, useOnboardingContext } from "./onboarding-provider";

const StepsNavigator = ({
  title,
  module,
  stepsCount,
}: {
  title: string;
  module?: string;
  stepsCount: number;
}) => {
  const { setCurrentStep, currentStep } = useOnboardingContext();

  const handleBack = () => {
    setCurrentStep((currentStep - 1) as CurrentStep);
  };
// Adjusted logic to determine when to apply the special styling and behavior
const isPenultimateStep = currentStep === stepsCount - 1;
const isLastStep = currentStep === stepsCount;

return (
  <div className="flex items-center justify-between px-6 font-bold">
    <button
      onClick={handleBack}
      aria-label="Previous step"
      disabled={currentStep === 1}
      className="disabled:opacity-40"
    >
      <Icons.arrowLeft />
    </button>
    {isPenultimateStep && module === "3/3" || isLastStep && module && module !== "3/3" ? (
      <div className="flex items-center gap-2 rounded-full border border-solid border-black bg-green-400/40 px-2.5 py-1.5">
        <Icons.check className="size-4" />
        <div className="text-center text-base font-bold leading-4 text-slate-800">
          {title}
        </div>
      </div>
    ) : isLastStep && module === "3/3" ? (
      <div className="flex items-center gap-2 rounded-full border border-solid border-black bg-green-400/40  px-2.5 py-1.5">
        <div className="text-center text-base font-bold leading-4 text-slate-800">
            All Set and Ready to Go!
        </div>
      </div>
    ) : (
      <span className="text-[#222B45]">{title}</span>
    )}
    <span className="text-xs">{module}</span>
  </div>
);
};

export default StepsNavigator;
