"use client";
import React from "react";
import { useOnboardingContext } from "./onboarding-provider";
import {
  DISCOVERING_YOU_STEPS_COUNT,
  discoveringYouSteps,
} from "./discovering-you-steps";
import StepsNavigator from "./steps-navigator";
import StepsTracker from "./steps-tracker";

export const DiscoveringYou: React.FC = () => {
  const { currentStep, handleNextStep } = useOnboardingContext();

  const StepToRender =
    discoveringYouSteps[currentStep as keyof typeof discoveringYouSteps];

  return (
    <>
      <StepsTracker
        currentStep={currentStep}
        stepsCount={DISCOVERING_YOU_STEPS_COUNT - 1}
      />
      <StepsNavigator
        stepsCount={DISCOVERING_YOU_STEPS_COUNT}
        title="Discovering You"
        module="3/3"
      />
      <StepToRender onValid={handleNextStep} />
    </>
  );
};
