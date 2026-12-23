"use client";
import React from "react";
import { useOnboardingContext } from "./onboarding-provider";

import StepsNavigator from "./steps-navigator";
import StepsTracker from "./steps-tracker";
import {
  NUTRITION_GOALS_STEPS_COUNT,
  nutritionGoalsSteps,
} from "./nutrition-goals-steps";

export const NutritionGoals: React.FC = () => {
  const { currentStep, handleNextStep } = useOnboardingContext();

  const StepToRender =
    nutritionGoalsSteps[currentStep as keyof typeof nutritionGoalsSteps];

  return (
    <>
      <StepsTracker
        currentStep={currentStep}
        stepsCount={NUTRITION_GOALS_STEPS_COUNT - 1}
      />
      <StepsNavigator
        stepsCount={NUTRITION_GOALS_STEPS_COUNT}
        title="Nutritional goals"
        module="2/3"
      />
      <StepToRender onValid={handleNextStep} />
    </>
  );
};
