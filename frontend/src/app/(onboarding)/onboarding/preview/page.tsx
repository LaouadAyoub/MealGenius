"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useOnboardingContext } from "~/components/onboarding/onboarding-provider";
import StepsNavigator from "~/components/onboarding/steps-navigator";
import StepsTracker from "~/components/onboarding/steps-tracker";
import { tailorMyTasteSteps } from "~/components/onboarding/tailor-my-tastes-steps";
import { buttonVariants } from "~/components/ui/button";

const previewSteps = [
  tailorMyTasteSteps[1],
  tailorMyTasteSteps[2],
  tailorMyTasteSteps[3],
  tailorMyTasteSteps[4],
  tailorMyTasteSteps[5],
  tailorMyTasteSteps[9],
];

export default function QuestionnairePreview() {
  const { currentStep, handleNextStep } = useOnboardingContext();
  const top = useRef<HTMLDivElement>(null);
  const Step = previewSteps[currentStep - 1];

  useEffect(() => {
    top.current?.scrollIntoView({ block: "start" });
  }, [currentStep]);

  return (
    <div ref={top} className="space-y-3 pb-3">
      <div className="flex flex-wrap items-center justify-between gap-2 px-6 text-sm text-slate-600">
        <p>Questionnaire preview · {Step ? `Step ${currentStep} of ${previewSteps.length}` : "Complete"}</p>
        {Step && <Link href="/demo" className="font-semibold underline underline-offset-4">Skip to sample plan</Link>}
      </div>
      {currentStep === 1 && <p className="px-6 text-sm text-slate-600">Try the taste questions, then browse a preset plan. Your answers stay in this preview.</p>}
      <StepsTracker currentStep={currentStep} stepsCount={previewSteps.length} />
      <StepsNavigator title="Tastes" stepsCount={previewSteps.length + 1} />
      {Step ? (
        <Step onValid={handleNextStep} />
      ) : (
        <section className="mx-6 space-y-4 rounded-2xl border border-black bg-[#FFF6F1] p-5">
          <h1 className="font-plus-jakarta text-2xl font-bold">You’ve explored the questionnaire</h1>
          <p>Next, browse a preset meal plan for Alex, a fictional profile. Your answers stay in this preview and aren’t used to generate a plan.</p>
          <Link href="/demo" className={buttonVariants({ size: "lg", className: "w-full !font-bold" })}>
            View a sample plan
          </Link>
        </section>
      )}
    </div>
  );
}
