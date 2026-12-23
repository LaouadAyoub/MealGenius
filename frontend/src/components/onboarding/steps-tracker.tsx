import React from "react";
import { cn } from "lib/utils";

type StepsTrackerProps = {
  currentStep: number;
  stepsCount: number;
};

const StepsTracker = ({ currentStep, stepsCount }: StepsTrackerProps) => {
  return (
    <div className="flex justify-between gap-x-2 px-6 pb-1 md:pb-2">
      {Array.from({ length: stepsCount }).map((_, index) => {
        const stepNumber = index + 1;
        const isCurrentStep = stepNumber === currentStep;
        const isPassedStep = stepNumber < currentStep;
        return (
          <div
            key={stepNumber}
            className={cn(
              isPassedStep
                ? "border-[#222B45]"
                : isCurrentStep
                  ? "border-[#FAB8C6]"
                  : "border-[#222B45]/10",
              `w-full rounded-full border-2`,
            )}
          />
        );
      })}
    </div>
  );
};

export default StepsTracker;
