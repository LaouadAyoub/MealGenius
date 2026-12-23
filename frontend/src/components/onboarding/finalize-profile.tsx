// src/components/onboarding/finalize-profile.tsx
"use client";
import React from "react";
import { useOnboardingContext } from "./onboarding-provider";
import StepsNavigator from "./steps-navigator";
import StepsTracker from "./steps-tracker";
import { FINALIZE_PROFILE_STEPS_COUNT, finalizeProfileSteps } from "./finalize-profile-steps";


export const FinalizeProfile: React.FC = () => {
  const { currentStep, handleNextStep } = useOnboardingContext();

  const StepToRender =
    finalizeProfileSteps[currentStep as keyof typeof finalizeProfileSteps];

  return (
    <>
      <StepsTracker
        currentStep={currentStep}
        stepsCount={FINALIZE_PROFILE_STEPS_COUNT - 1}
      />
      <StepsNavigator
        stepsCount={FINALIZE_PROFILE_STEPS_COUNT}
        title="Finalize Profile"
        module=""
      />
      <StepToRender onValid={handleNextStep} />
    </>
  );
};
