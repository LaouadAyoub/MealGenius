import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import React, { useTransition } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { cn } from "~/lib/utils";
import {
  activityLevelSchema,
  ageSchema,
  nameSchema,
  sexeSchema,
  weightHeightSchema,
} from "~/lib/validation/multistep-schemas";
import { Button } from "../ui/button";
import { Icons } from "../ui/icons";
import { Illustrations } from "../ui/illustrations";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { RadioGroup, RadioGroupItem } from "../ui/radio-group";
import { Textarea } from "../ui/textarea";
import { useOnboardingContext } from "./onboarding-provider";
import StyledBgContainer from "../ui/Style-bg-container";

export const Name = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof nameSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<z.infer<typeof nameSchema>>({
    resolver: zodResolver(nameSchema),
    defaultValues: {
      name: formData.name,
    },
  });
  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="relative flex h-full flex-col p-3 md:p-6 text-[#1D283B]"
    >
      <div className=" flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold ">
            🌟 What’s your superstar name?
          </h1>
          <p className="mt-4">We would love to know how to call you!</p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Knowing your name lets us greet you personally and <strong>tailor your experience.</strong> It&apos;s the first step in making MealGenius your own <strong>personal chef</strong> that knows just what you like.
          </PopoverContent>
        </Popover>
      </div>

      <Input {...register("name")} placeholder="Name" className="my-6" />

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

export const Age = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof ageSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof ageSchema>>({
    resolver: zodResolver(ageSchema),
    defaultValues: {
      age: formData.age,
    },
  });

  const ages = ["20", "20-25", "25-30", "30-35", "35-40", "40-45", "45"];

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col p-2 text-[#1D283B]"
    >
      <div className="flex items-start justify-between">
        <h1 className="text-2xl font-bold ">🌟 How old are you ?</h1>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Your age is crucial in calculating your <strong>daily caloric needs</strong>. This info helps us tailor your meal recommendations to support your metabolism and energy levels throughout the day.
          </PopoverContent>
        </Popover>
      </div>
      <RadioGroup
        value={watch("age")}
        onValueChange={(value) => setValue("age", value)}
        className="mt-6 grid grid-cols-2 gap-4 font-plus-jakarta"
      >
        {ages.map((age) => (
          <Label
            htmlFor={age}
            key={age}
            className={cn(
              watch("age") === age
                ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                : "border bg-white",
              "flex w-full flex-col items-center justify-center rounded-xl border-black py-5 text-xl font-bold ",
            )}
          >
            <RadioGroupItem className="hidden" value={age} id={age} />
            {age === "20" ? (
              <span className="text-xs font-normal">Bellow</span>
            ) : age === "45" ? (
              <span className="text-xs font-normal">Above</span>
            ) : (
              ""
            )}
            {age}
          </Label>
        ))}
      </RadioGroup>
      <div className="mt-5">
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

export const Sexe = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof sexeSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    register,
    formState: { errors },
  } = useForm<z.infer<typeof sexeSchema>>({
    resolver: zodResolver(sexeSchema),
    defaultValues: {
      sexe: formData.sexe,
    },
  });

  const sexe = ["male", "female", "Other"];
  const selectedSexe = watch("sexe");

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col p-3 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold ">
            Which sex best describes you ?
          </h1>
          <p className="mt-4">
            Sex and hormones impact how our bodies metabolize food.
          </p>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
              Knowing whether you&apos;re male, female, or other helps us accurately calculate your <strong>Basal Metabolic Rate (BMR)</strong> and daily caloric needs. This ensures your meal suggestions are perfectly portioned for <strong>your body&apos;s energy requirements</strong>.

          </PopoverContent>
        </Popover>
      </div>

      <RadioGroup
        className="my-6"
        value={watch("sexe")}
        onValueChange={(value) => setValue("sexe", value)}
      >
        {sexe.map((sexe) => (
          <Label
            htmlFor={sexe}
            key={sexe}
            className={cn(
              watch("sexe") === sexe
                ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                : "border bg-white",
              "flex justify-between rounded-xl  border-black px-4 py-[18px]  font-bold capitalize",
            )}
          >
            {sexe}
            <RadioGroupItem value={sexe} id={sexe} />
          </Label>

        ))}
      </RadioGroup>
      {selectedSexe === "Other" && (
        <textarea
          {...register("otherSexeDetails")}
          placeholder="Please elaborate on your gender identity to help us tailor your nutrition plan."
          className="px-2 mb-8 -mt-3 rounded border-2 border-gray-300 w-full"
          aria-label="Details for Other sexe"
        ></textarea>


      )}
      <div className="mt-auto">
        <Button
          className="w-full items-center gap-2 py-4"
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

// export const GenderIdentity = ({
//   onValid,
// }: {
//   onValid: (data: z.infer<typeof genderIdentitySchema>) => void;
// }) => {
//   const { formData } = useOnboardingContext();

//   const {
//     handleSubmit,
//     setValue,
//     watch,
//     register,
//     formState: { errors },
//   } = useForm<z.infer<typeof genderIdentitySchema>>({
//     resolver: zodResolver(genderIdentitySchema),
//     defaultValues: {
//       genderIdentity: formData.genderIdentity,
//       selfIdentityDescription: formData.selfIdentityDescription,
//     },
//   });
//   const genderIdentities = [
//     "man",
//     "woman",
//     "non-binary",
//     "self identity",
//     "prefer not to say",
//   ];

//   return (
//     <form
//       onSubmit={handleSubmit(onValid)}
//       className="flex h-full flex-col p-6 text-[#1D283B]"
//     >
//       <div className="flex items-baseline justify-between">
//         <div>
//           <h1 className="text-2xl font-bold ">
//             What gender do you identify with ?
//           </h1>
//           <p className="mt-4">
//             People may identify themselves with more than just sex and hormones.
//           </p>
//         </div>
//         <Popover>
//           <PopoverTrigger>
//             <Icons.questionMark />
//           </PopoverTrigger>
//           <PopoverContent align="end" className="">
//               Knowing whether you're male, female, or other helps us accurately calculate your <strong>Basal Metabolic Rate (BMR)</strong> and daily caloric needs. This ensures your meal suggestions are perfectly portioned for <strong>your body's energy requirements</strong>.


//           </PopoverContent>
//         </Popover>
//       </div>

//       <RadioGroup
//         className="my-6"
//         value={watch("genderIdentity")}
//         onValueChange={(value) => setValue("genderIdentity", value)}
//       >
//         {genderIdentities.map((genderIdentity) => (
//           <React.Fragment key={genderIdentity}>
//             <Label
//               htmlFor={genderIdentity}
//               className={cn(
//                 watch("genderIdentity") === genderIdentity
//                   ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
//                   : "border bg-white",
//                 "flex justify-between rounded-xl border-black px-4 py-[18px]  font-bold capitalize",
//               )}
//             >
//               {genderIdentity}
//               <RadioGroupItem value={genderIdentity} id={genderIdentity} />
//             </Label>
//             {genderIdentity === "self identity" &&
//               watch("genderIdentity") === genderIdentity && (
//                 <Textarea
//                   className=""
//                   placeholder="Identify your self here.."
//                   {...register("selfIdentityDescription")}
//                 />
//               )}
//           </React.Fragment>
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

export const WeightHeight = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof weightHeightSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<z.infer<typeof weightHeightSchema>>({
    resolver: zodResolver(weightHeightSchema),
    defaultValues: {
      weight: formData.weight,
      height: formData.height,
      weightUnit: formData.weightUnit || "lbs",
      heightUnit: formData.heightUnit || "ft",
    },
  });
  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="relative flex h-full flex-col p-3 md:p-6 text-[#1D283B]"
    >
      <div className=" flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold">What’s your current weight ? </h1>
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
            Knowing your <strong>weight and height</strong> is key for us to accurately determine your <strong>Basal Metabolic Rate (BMR)</strong>. This data helps in customizing your meals with the ideal <strong>calorie count</strong> for your unique body requirements, supporting your <strong>health and wellness goals</strong>.
          </PopoverContent>
        </Popover>
      </div>

      <div className="relative mt-6">
        <Input {...register("weight")} placeholder="Your weight" className="" />
        <div className="absolute right-1 top-1 flex w-fit items-center gap-1 rounded-lg bg-gray-100 p-1 font-bold text-black">
          <button
            type="button"
            className={cn(
              watch("weightUnit") === "lbs" && "bg-black text-white",
              "rounded-lg px-2.5 py-2",
            )}
            onClick={() => setValue("weightUnit", "lbs")}
          >
            lbs
          </button>
          <button
            type="button"
            className={cn(
              watch("weightUnit") === "kg" && "bg-black text-white",
              "rounded-lg px-2.5 py-2",
            )}
            onClick={() => setValue("weightUnit", "kg")}
          >
            kg
          </button>
        </div>
      </div>

      <div className=" mt-8 mb-6 flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold ">And your height ?</h1>
        </div>

      </div>

      <div className="relative mb-12 ">
        <Input {...register("height")} placeholder="Your height" className="" />
        <div className="absolute right-1 top-1 flex w-fit items-center gap-1 rounded-lg bg-gray-100 p-1 font-bold text-black">
          <button
            type="button"
            className={cn(
              watch("heightUnit") === "ft" && "bg-black text-white",
              "rounded-lg px-2.5 py-2",
            )}
            onClick={() => setValue("heightUnit", "ft")}
          >
            ft
          </button>
          <button
            type="button"
            className={cn(
              watch("heightUnit") === "cm" && "bg-black text-white",
              "rounded-lg px-2.5 py-2",
            )}
            onClick={() => setValue("heightUnit", "cm")}
          >
            cm
          </button>
        </div>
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

export const ActivityLevel = ({
  onValid,
}: {
  onValid: (data: z.infer<typeof activityLevelSchema>) => void;
}) => {
  const { formData } = useOnboardingContext();

  const {
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<z.infer<typeof activityLevelSchema>>({
    resolver: zodResolver(activityLevelSchema),
    defaultValues: {
      activityLevel: formData.activityLevel,
    },
  });

  const activityLevels = [
    {
      title: "🌪️ Always on the go",
      description: "For the non-stop, energetic dynamos!",
    },
    {
      title: "⚽ Regulary active",
      description: "Often exercising or on the move! 🚴‍♀️",
    },
    {
      title: "⚔️ Occasionally active",
      description: "The weekend warriors and sporadic sporties!",
    },
    {
      title: "🛋️ Seldom active",
      description: "Enjoying the slower pace!",
    },
    {
      title: "🧘 Rarely active",
      description: "Relaxed and low-key? We've got your back!",
    },
  ];

  return (
    <form
      onSubmit={handleSubmit(onValid)}
      className="flex h-full flex-col p-3 py-2 md:p-6 text-[#1D283B]"
    >
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold ">
            How would you describe your daily activity level?
          </h1>
          {/* <p className="mt-4">
            This helps us match your meals to your lifestyle!
          </p> */}
        </div>
        <Popover>
          <PopoverTrigger>
            <Icons.questionMark />
          </PopoverTrigger>
          <PopoverContent align="end" className="">
          Your daily activity level gives us a snapshot of <strong>your energy output</strong>.
           Understanding this helps us to tailor your meal suggestions with the right amount of calories and nutrients to fuel your lifestyle, keeping you energized whether you&apos;re always on the go or enjoying a relaxed pace.        </PopoverContent>
        </Popover>
      </div>

      <RadioGroup
        className="my-3 md:my-6"
        value={watch("activityLevel")}
        onValueChange={(value) => setValue("activityLevel", value)}
      >
        {activityLevels.map(({ title, description }) => (
          <Label
            htmlFor={title}
            key={title}
            className={cn(
              watch("activityLevel") === title
                ? "border-2 bg-[#FECC56] shadow-[0px_4px_0_0_black]"
                : "border bg-white",
              "flex items-center justify-between rounded-xl border-black px-4 py-[18px] font-bold capitalize",
            )}
          >
            <div className="flex flex-col gap-2">
              <div>{title}</div>
              <div className="text-sm md:text-base font-normal italic">{description}</div>
            </div>
            <RadioGroupItem value={title} id={title} />
          </Label>
        ))}
      </RadioGroup>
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

export const DiscoveringYouCongratulations = () => {
  const { formData, setCurrentStep } = useOnboardingContext();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  async function handleContinue() {
    startTransition(() => {
      setCurrentStep(1);
    });
    router.push("/onboarding/finalize-profile/steps");
  }

  return (
    <div className="my-10 flex h-full flex-col px-6 text-[#1D283B]">
      <div className="flex flex-col items-center text-center text-lg font-medium text-slate-800 md:my-4">
        <div className="flex flex-col items-center -mt-10 gap-0">
        <Illustrations.discoveringYouCongratulations />
        <div className="md:mt-5 w-full text-4xl font-semibold">
          Great job {formData.name}!
        </div>
        </div>
        <StyledBgContainer>
          <p className="w-full font-plus-jakarta font-normal leading-7 gap-10">
            We&apos;ve successfully <strong>customized your profile</strong>
            <br></br><br></br>Now, let&apos;s <strong>finalize your account</strong>
          </p>
        </StyledBgContainer>
      </div>
      <div className="mt-4">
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

export const discoveringYouSteps = {
  //1: Name,
  1: Age,
  2: Sexe,
  //4: GenderIdentity,
  3: ActivityLevel ,
  4: WeightHeight,
  5: DiscoveringYouCongratulations,
};

export const DISCOVERING_YOU_STEPS_COUNT =
  Object.keys(discoveringYouSteps).length;
