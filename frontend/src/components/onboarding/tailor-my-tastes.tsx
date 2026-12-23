"use client";
import React from "react";
import { useOnboardingContext } from "./onboarding-provider";

import StepsNavigator from "./steps-navigator";
import StepsTracker from "./steps-tracker";
import {
  TAILOR_MY_TASTE_STEPS_COUNT,
  tailorMyTasteSteps,
} from "./tailor-my-tastes-steps";

export const TailorMyTastes: React.FC = () => {
  const { currentStep, handleNextStep } = useOnboardingContext();

    // Add check for valid step
  if (currentStep > TAILOR_MY_TASTE_STEPS_COUNT) {
    return null;
  }
  const StepToRender =
    tailorMyTasteSteps[currentStep as keyof typeof tailorMyTasteSteps];


  return (
    <>
      <StepsTracker
        currentStep={currentStep}
        stepsCount={TAILOR_MY_TASTE_STEPS_COUNT - 2}
      />
      <StepsNavigator
        stepsCount={TAILOR_MY_TASTE_STEPS_COUNT}
        title={'Tastes'}
        module="1/3"
      />
      <StepToRender onValid={handleNextStep} />
    </>
  );
};
