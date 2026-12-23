import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React, { useCallback, useTransition, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cn } from "~/lib/utils";
import {
  dietaryPreferencesSchema,
  dietaryPreferencesMacrosSchema,
  foodAllergiesSchema,
  healthConditionsSchema,
  mainGoalSchema,
  mentalHealthConditionsSchema,
  nutritionKnowledgeSchema,
  weightGoalSchema,
} from "~/lib/validation/multistep-schemas";
import { Button } from "../ui/button";
import { Checkbox } from "../ui/checkbox";
import { Icons } from "../ui/icons";
import { Illustrations } from "../ui/illustrations";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Textarea } from "../ui/textarea";
import { useOnboardingContext } from "./onboarding-provider";
import  StyledBgContainer  from "../ui/Style-bg-container";

export const MainGoal = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof mainGoalSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof mainGoalSchema>>({
    resolver: zodResolver(mainGoalSchema),
    defaultValues: {
      mainGoals: formData.mainGoals ?? [],
      otherMainGoals: formData.otherMainGoals,
    },
  });

  const mainGoals = [
    "🧘 Mental Wellness and Focus",
    "⏲️ Weight Loss",
    "⏲️ Weight Gain",
    "🦠 Gut Health",
    "💪 Muscle Building and Fitness",
    "⚡ Energy and Stamina Enhancement",
    "🌿 Digestive Health",
    "🛡️ Boosting Immunity",
    "🫀 Heart Health",
    "💖 Sexual Health",
    "🌙 Hormonal Balance",
    "🤔 Mindful Healthy Eating",
  ];

  const isChecked = useCallback(
    (mainGoal: string) => {
      return watch("mainGoals")?.includes(mainGoal);
    },
    [watch],
  );
  const [customGoal, setCustomGoal] = useState("");
  const addCustomGoal = () => {
    if (customGoal && !mainGoals.includes(customGoal)) {
      setValue("mainGoals", [...watch("mainGoals"), customGoal]);
      setCustomGoal(""); // Clear the input after adding
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex flex-col p-3 md:p-5 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-base md:text-lg font-bold ">
            🎯 What&apos;s your main goals in this nutritional quest?
          </h1>
          {/* <p className="mt-4">
            Select Your Top Health Goals! , Up to three goals to guide your meal
            choices.{" "}
          </p> */}
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
                By knowing what you&apos;re striving for, whether it&apos;s <strong>fitness, well-being</strong>, or overall <strong>health</strong>, we can <strong>fine-tune</strong> your meal selection and your nutrition guides to be your ally in reaching those <strong>milestones</strong>.

          </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col gap-2 md:gap-3">
        <Textarea
          className="h-2"
          placeholder="here you can add more details..."
          {...register("otherMainGoals")}
        />
        {mainGoals.map((mainGoal) => (
          <React.Fragment key={mainGoal}>
            <Label
              htmlFor={mainGoal}
              className={cn(
                isChecked(mainGoal)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex justify-between rounded-xl border-black px-4 py-[18px]  font-bold capitalize",
              )}
            >
              {mainGoal}
              <Checkbox
                checked={isChecked(mainGoal)}
                id={mainGoal}
                onCheckedChange={(checked) => {
                  if (watch("mainGoals").length === 3 && checked) {
                    return;
                  }

                  if (checked) {
                    setValue("mainGoals", [...watch("mainGoals"), mainGoal]);
                  } else {
                    setValue(
                      "mainGoals",
                      watch("mainGoals").filter((goal) => goal !== mainGoal),
                    );
                  }
                }}
              />
            </Label>
          </React.Fragment>
        ))}
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};

export const WeightGoal = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof weightGoalSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof weightGoalSchema>>({
    resolver: zodResolver(weightGoalSchema),
    defaultValues: {
      pace: formData.pace,
      weightGoal: formData.weightGoal,
      weightGoalUnit: formData.weightGoalUnit ?? "lbs",
    },
  });

  const weightGoalPace = ["Gradual progress", "Quick progress"];

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col p-3 md:p-6 text-[#1D283B]"
    >
      <div className=" flex items-baseline justify-between">
        <div>
          <h1 className="text-base md:text-lg font-bold ">🎯 Got a goal weight in mind?</h1>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
          Your <strong>goal weight</strong> helps us personalize your journey even further. It guides the customization of your meal plans, ensuring they support your <strong>weight objectives</strong>. Don’t worry, it’s not set in stone; you can adjust as you go!
          </PopoverContent>
        </Popover>
      </div>

      <div className="relative mt-6">
        <Input {...register("weightGoal")} placeholder="170" className="" />
        <div className="absolute right-1 top-1 flex w-fit items-center gap-1 rounded-lg bg-gray-100 p-1 font-bold text-black">
          <button
            type="button"
            className={cn(
              watch("weightGoalUnit") === "lbs" && "bg-black text-white",
              "rounded-lg px-2.5 py-2",
            )}
            onClick={() => setValue("weightGoalUnit", "lbs")}
          >
            lbs
          </button>
          <button
            type="button"
            className={cn(
              watch("weightGoalUnit") === "kg" && "bg-black text-white",
              "rounded-lg px-2.5 py-2",
            )}
            onClick={() => setValue("weightGoalUnit", "kg")}
          >
            kg
          </button>
        </div>
      </div>

      <div className="mt-8 flex items-baseline justify-between">
        <div>
          <h1 className="text-base md:text-lg font-bold ">
            📅 What&apos;s your preferred pace for reaching your target weight?
          </h1>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Selecting a pace—<strong>gradual or quick</strong>—allows us to align meal portions and nutritional balance with how fast you want to move towards your goal. It’s about pacing your progress in a way that feels right for <strong>you</strong>.
          </PopoverContent>
        </Popover>
      </div>

      <div className="flex flex-col gap-2.5">
        <RadioGroup
          className="my-6"
          value={watch("pace")}
          onValueChange={(value) =>
            setValue("pace", value as "Gradual progress" | "Quick progress")
          }
        >
          {weightGoalPace.map((pace) => (
            <React.Fragment key={pace}>
              <Label
                htmlFor={pace}
                className={cn(
                  watch("pace") === pace
                    ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                    : "border bg-white",
                  "flex justify-between rounded-xl border-black px-4 py-[18px]  font-bold capitalize",
                )}
              >
                <div className="flex items-center gap-1">
                  {pace === "Fast weight gain" ? (
                    <Icons.threeChevrons />
                  ) : (
                    <Icons.twoChevrons />
                  )}
                  {pace}
                </div>
                <RadioGroupItem value={pace} id={pace} />
              </Label>
            </React.Fragment>
          ))}
        </RadioGroup>
      </div>
      <div className="mt-auto">
        <Button
          className="w-full items-center gap-2"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};

// export const NutritionKnowledge = ({
//   onValid,
// }: {
//   onValid: (data: z.infer<typeof nutritionKnowledgeSchema>) => void;
// }) => {
//   const { formData } = useOnboardingContext();

//   const {
//     handleSubmit,
//     setValue,
//     watch,
//     formState: { errors },
//   } = useForm<z.infer<typeof nutritionKnowledgeSchema>>({
//     resolver: zodResolver(nutritionKnowledgeSchema),
//     defaultValues: {
//       nutritionKnowledge: formData.nutritionKnowledge,
//     },
//   });

//   const nutritionKnowledgeList = [
//     {
//       title: "Beginner",
//       description: "Just starting out on my nutrition journey.",
//     },
//     {
//       title: "Somewhat Knowledgeable",
//       description: "I know a bit, but there's more to learn.",
//     },
//     {
//       title: "Intermediate",
//       description: "Comfortable with basic nutrition concepts.",
//     },
//     {
//       title: "Very Knowledgeable",
//       description: "Well-versed in nutrition, looking to fine-tune.",
//     },
//   ];

//   return (
//     <form
//       onSubmit={handleSubmit(onValid)}
//       className="flex h-full flex-col p-6 text-[#1D283B]"
//     >
//       <div className="flex items-baseline justify-between">
//         <div>
//           <h1 className="text-2xl font-bold ">
//             🤓 How would you describe your knowledge of nutrition and diet?
//           </h1>
//         </div>
//         <Popover>
//           <PopoverTrigger>
//             <Icons.questionMark />
//           </PopoverTrigger>
//           <PopoverContent align="end" className="">
//             We want know your name to Lorem ipsum dolor sit amet consectetur,
//             adipisicing elit. Corporis harum odio voluptate enim nisi ipsam, vel
//             reiciendis. Quos, modi. Quae.
//           </PopoverContent>
//         </Popover>
//       </div>

//       <RadioGroup
//         className="my-6"
//         value={watch("nutritionKnowledge")}
//         onValueChange={(value) => setValue("nutritionKnowledge", value as any)}
//       >
//         {nutritionKnowledgeList.map(({ title, description }) => (
//           <Label
//             htmlFor={title}
//             key={title}
//             className={cn(
//               watch("nutritionKnowledge") === title
//                 ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
//                 : "border bg-white",
//               "flex items-center justify-between rounded-xl border-black px-4 py-[18px] font-bold capitalize",
//             )}
//           >
//             <div className="flex flex-col gap-2">
//               <div>{title}</div>
//               <div className="text-xs font-normal">{description}</div>
//             </div>
//             <RadioGroupItem value={title} id={title} />
//           </Label>
//         ))}
//       </RadioGroup>
//       <div className="mt-auto">
//         <Button
//           className="w-full items-center gap-2"
//           variant="default"
//           size="lg"
//           type="submit"
//         >
//           Next
//           <Icons.arrowRight />
//         </Button>
//       </div>
//     </form>
//   );
// };

export const DietaryPreferences = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof dietaryPreferencesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof dietaryPreferencesSchema>>({
    resolver: zodResolver(dietaryPreferencesSchema),
    defaultValues: {
      dietaryPreferences: formData.dietaryPreferences ?? [],
    },
  });

  const dietaryPreferencesList = [
    {
      title: "Vegetarian",
      description: "No meat, poultry, or fish.",
    },
    {
      title: "Gluten-Free",
      description: "No wheat, barley, rye, and other gluten-containing foods.",
    },
    {
      title: "Dairy-Free",
      description: "Excludes milk and other dairy products.",
    },
    {
      title: "Vegan",
      description: "No animal products at all, including dairy and eggs.",
    },
    {
      title: "Pescatarian",
      description: "Includes fish but no other meat or poultry.",
    },
    {
      title: "No Red Meat",
      description: "Well-versed in nutrition, looking to fine-tune.",
    },
    {
      title: "Other", // Add an "Other" option
      description: "Specify your preference.",
    },
  ];

  const isChecked = useCallback(
    (title: string) => {
      return watch("dietaryPreferences")?.includes(title);
    },
    [watch],
  );

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col px-3 py-1 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-base md:text-lg font-bold">
            🥦 Do you follow any specific dietary preferences based on food sources? (optional)
          </h1>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Understanding your dietary preferences based on <strong>food sources</strong> like vegetarian, vegan, or gluten-free, helps us to craft meal suggestions that align with your eating philosophy and lifestyle. It’s not just about the nutrients; it’s about respecting your food choices and ensuring every meal fits your definition of good eating.

        </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 md:my-6 flex flex-col gap-2.5">
        {dietaryPreferencesList.map(({ title, description }) => (
          <React.Fragment key={title}>
            <Label
              htmlFor={title}
              className={`flex justify-between rounded-xl border-black px-4 py-[18px] font-bold capitalize ${
                isChecked(title)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white"
              }`}
            >
              <div className="flex flex-col gap-2">
                <div>{title}</div>
                {title !== "Other" && (
                  <div className="text-sm md:text-base font-normal italic">{description}</div>
                )}
              </div>
              <Checkbox
                checked={isChecked(title)}
                id={title}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setValue("dietaryPreferences", [
                      ...watch("dietaryPreferences"),
                      title,
                    ]);
                  } else {
                    setValue(
                      "dietaryPreferences",
                      watch("dietaryPreferences").filter(
                        (pref) => pref !== title,
                      ),
                    );
                  }
                }}
              />
            </Label>
            {title === "Other" && isChecked(title) && (
              <Textarea
                className=""
                placeholder="Write your specific dietary preference..."
                {...register("otherDietaryPreferences")}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};


export const DietaryPreferencesMacros = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof dietaryPreferencesMacrosSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof dietaryPreferencesMacrosSchema>>({
    resolver: zodResolver(dietaryPreferencesMacrosSchema),
    defaultValues: {
      dietaryPreferencesMacros: formData.dietaryPreferencesMacros ?? [],
    },
  });

  const dietaryPreferencesList = [
    {
      title: "Let us choose based on your nutritional goals (Recommended)",
      description: "We will suggest meals based on your nutritional goals.",
    },
    {
      title: "Low-Carb",
      description: "Reduced carbohydrate intake, focusing on proteins and fats",
    },
    {
      title: "Ketogenic",
      description: "Very low-carb, high-fat for ketosis.",
    },
    {
      title: "Balanced Carbs",
      description: "Moderate carbohydrate intake within a balanced diet.",
    },
    {
      title: "High-Protein",
      description: "Focus on high protein foods for muscle and overall health",
    },
    {
      title: "Other", // Add an "Other" option
      description: "Specify your preference.",
    },
  ];

  const isChecked = useCallback(
    (title: string) => {
      return watch("dietaryPreferencesMacros")?.includes(title);
    },
    [watch],
  );

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col px-3 py-2 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-base md:text-lg font-bold">
            🥦 Do you prefer a diet focused on specific macronutrients?
          </h1>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
                Selecting a macronutrient focus like <strong>low-carb</strong>, <strong>ketogenic</strong>, <strong>balanced carbs</strong>, or <strong>high-protein</strong> informs us how to balance your meals for your specific health and fitness goals. This way, we align your meal recipes with the right mix of proteins, fats, and carbohydrates for your desired outcomes.
        </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col gap-2">
        {dietaryPreferencesList.map(({ title, description }) => (
          <React.Fragment key={title}>
            <Label
              htmlFor={title}
              className={`flex justify-between rounded-xl border-black px-4 py-[18px] font-bold capitalize ${
                isChecked(title)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white"
              }`}
            >
              <div className="flex flex-col gap-2">
                <div>{title}</div>
                {title !== "Other" && (
                  <div className="text-sm md:text-base font-normal italic">{description}</div>
                )}
              </div>
              <Checkbox
                checked={isChecked(title)}
                id={title}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setValue("dietaryPreferencesMacros", [
                      ...watch("dietaryPreferencesMacros"),
                      title,
                    ]);
                  } else {
                    setValue(
                      "dietaryPreferencesMacros",
                      watch("dietaryPreferencesMacros").filter(
                        (pref) => pref !== title,
                      ),
                    );
                  }
                }}
              />
            </Label>
            {title === "Other" && isChecked(title) && (
              <Textarea
                className=""
                placeholder="Write your specific dietary preference..."
                {...register("otherDietaryPreferencesMacros")}
              />
            )}
          </React.Fragment>
        ))}
      </div>

      <div className="sticky bottom-0 left-0 right-0 p-4 mt-auto">
        <Button
          className="w-full items-center gap-2 text-black rounded-full h-14 bg-[#FAE2D8] hover:bg-[#FAE2D8]/90"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};


export const FoodAllergies = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof foodAllergiesSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof foodAllergiesSchema>>({
    resolver: zodResolver(foodAllergiesSchema),
    defaultValues: {
      FoodAllergies: formData.FoodAllergies ?? [],
    },
  });

  const foodAllergiesList = [
    "Lactose",
    "Milk",
    "Eggs",
    "Peanuts",
    "Tree nuts",
    "Other",
  ];

  const isChecked = useCallback(
    (foodAllergy: string) => {
      return watch("FoodAllergies")?.includes(foodAllergy);
    },
    [watch],
  );

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-base md:text-lg font-bold ">
            🥜 Do you have any food allergies ?
          </h1>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
                Knowing about any <strong>allergies</strong> you have ensures that your meal recipes are <strong>safe</strong> and enjoyable for you. We want to avoid suggesting anything that could cause you discomfort or harm, keeping your meals both <strong>delicious</strong> and <strong>allergy-friendly</strong>.
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col gap-2">
        {foodAllergiesList.map((foodAllergy) => (
          <React.Fragment key={foodAllergy}>
            <Label
              htmlFor={foodAllergy}
              className={cn(
                isChecked(foodAllergy)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex justify-between rounded-xl border-black px-4 py-[18px]  font-bold capitalize",
              )}
            >
              {foodAllergy}
              <Checkbox
                checked={isChecked(foodAllergy)}
                id={foodAllergy}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setValue("FoodAllergies", [
                      ...watch("FoodAllergies"),
                      foodAllergy,
                    ]);
                  } else {
                    setValue(
                      "FoodAllergies",
                      watch("FoodAllergies").filter(
                        (goal) => goal !== foodAllergy,
                      ),
                    );
                  }
                }}
              />
            </Label>
            {foodAllergy === "Other" &&
              watch("FoodAllergies").includes(foodAllergy) && (
                <Textarea
                  className=""
                  placeholder="Write your specific food allergy..."
                  {...register("otherFoodAllergies")}
                />
              )}
          </React.Fragment>
        ))}
      </div>
      <div className="mt-auto">
        <Button
          className="w-full items-center gap-2"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};

export const HealthCondition = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof healthConditionsSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof healthConditionsSchema>>({
    resolver: zodResolver(healthConditionsSchema),
    defaultValues: {
      healthConditions: formData.healthConditions ?? [],
    },
  });

  const healthConditionsList = [
    "Diabetes",
    "Heart Disease",
    "High Cholesterol",
    "Hypertension",
    "Arthritis",
    "Chronic Kidney Disease",
    "Stress",
    "ADHD",
    "Anxiety",
    "Other",
  ];

  const isChecked = useCallback(
    (healthCondition: string) => {
      return watch("healthConditions")?.includes(healthCondition);
    },
    [watch],
  );

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col px-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-base md:text-lg font-bold ">
            🩺 Managing a Health Condition ?
          </h1>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
            Informing us about any health conditions like <strong>diabetes, heart disease, hypertension, arthritis</strong>, or <strong>chronic kidney disease</strong> allows us to personalize your meal recipes. This way, they support your medical needs and complement any treatment plans, while still being full of flavor.
          </PopoverContent>
        </Popover>
      </div>

      <div className="my-3 flex flex-col gap-2.5">
        {healthConditionsList.map((healthCondition) => (
          <React.Fragment key={healthCondition}>
            <Label
              htmlFor={healthCondition}
              className={cn(
                isChecked(healthCondition)
                  ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                  : "border bg-white",
                "flex justify-between rounded-xl border-black px-4 py-[18px]  font-bold capitalize",
              )}
            >
              {healthCondition}
              <Checkbox
                checked={isChecked(healthCondition)}
                id={healthCondition}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setValue("healthConditions", [
                      ...watch("healthConditions"),
                      healthCondition,
                    ]);
                  } else {
                    setValue(
                      "healthConditions",
                      watch("healthConditions").filter(
                        (goal) => goal !== healthCondition,
                      ),
                    );
                  }
                }}
              />
            </Label>
            {healthCondition === "Other" &&
              watch("healthConditions").includes(healthCondition) && (
                <Textarea
                  className=""
                  placeholder="Any other health info you'd like to share? Your secrets are safe with us!"
                  {...register("otherHealthConditions")}
                />
              )}
          </React.Fragment>
        ))}
      </div>
      <div className="mt-auto">
        <Button
          className="w-full items-center gap-2"
          variant="default"
          size="lg"
          type="submit"
        >
          Next
          <Icons.arrowRight />
        </Button>
      </div>
    </form>
  );
};

export const NutritionGoalsCongratulations = () => {
  const { formData, setCurrentStep } = useOnboardingContext();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  async function handleContinue() {
    startTransition(() => {
      setCurrentStep(1);
    });
    router.push("/onboarding/discovering-you/steps");
  }

  return (
    <div className="my-6 flex h-full flex-col px-6 text-[#1D283B]">
      <div className="flex flex-col items-center text-center text-lg font-medium text-slate-800">
        <Illustrations.nutritionGoalsCongratulations />

        <div className="mt-6 md:mt-11 w-full text-[28px] font-semibold">
          We&apos;re Almost There!
        </div>
        <StyledBgContainer>
        <div className="font-plus-jakarta font-normal">
          <strong>Big thanks</strong> for sharing your <strong>nutritional goals</strong> with us! 🌟
        </div>
        </StyledBgContainer>
      </div>
      <div className="mt-auto">
        <Button
          className="w-full items-center gap-2"
          variant="default"
          size="lg"
          onClick={handleContinue}
        >
          Continue
        </Button>
      </div>
    </div>
  );
};

export const nutritionGoalsSteps = {
  1: MainGoal,
  2: DietaryPreferences,
  3: DietaryPreferencesMacros,
  4: FoodAllergies,
  5: HealthCondition,
  6: NutritionGoalsCongratulations,
};

export const NUTRITION_GOALS_STEPS_COUNT =
  Object.keys(nutritionGoalsSteps).length;
