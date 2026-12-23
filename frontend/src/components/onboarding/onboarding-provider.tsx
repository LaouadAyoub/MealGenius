import React, { createContext, useContext, useState } from "react";
import { FormData } from "~/lib/validation/multistep-schemas";
import { discoveringYouSteps } from "./discovering-you-steps";
import { nutritionGoalsSteps } from "./nutrition-goals-steps";
import { tailorMyTasteSteps } from "./tailor-my-tastes-steps";
import { finalizeProfileSteps } from "./finalize-profile-steps";

export type CurrentStep =
  | keyof typeof discoveringYouSteps
  | keyof typeof nutritionGoalsSteps
  | keyof typeof tailorMyTasteSteps
  | keyof typeof finalizeProfileSteps;

interface OnboardingContextProps {
  currentStep: CurrentStep;
  setCurrentStep: React.Dispatch<React.SetStateAction<CurrentStep>>;
  formData: FormData;
  setFormData: React.Dispatch<React.SetStateAction<FormData>>;
  handleNextStep: (newData: Partial<FormData>) => void;
  resetQuestionnaire: () => void;
}

export const OnboardingContext = createContext<
  OnboardingContextProps | undefined
>(undefined);

export const OnboardingProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [currentStep, setCurrentStep] = useState<CurrentStep>(1);
  const [formData, setFormData] = useState<FormData>({} as FormData);
  const handleNextStep = (newData: Partial<FormData>) => {
    setFormData({ ...formData, ...newData });

    setCurrentStep((currentStep + 1) as CurrentStep);
  };
  const resetQuestionnaire = () => {
    setCurrentStep(1);
    setFormData({} as FormData);
  };
  return (
    <OnboardingContext.Provider
      value={{
        currentStep,
        setCurrentStep,
        formData,
        setFormData,
        handleNextStep,
        resetQuestionnaire,
      }}
    >
      {children}
    </OnboardingContext.Provider>
  );
};

export const useOnboardingContext = () => {
  const context = useContext(OnboardingContext);
  if (!context) {
    throw new Error(
      "useOnboardingContext must be used within an OnboardingProvider",
    );
  }
  return context;
};
