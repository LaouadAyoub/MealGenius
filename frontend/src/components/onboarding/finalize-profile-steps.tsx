"use client";

// src/components/onboarding/finalize-profile-steps.tsx
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useOnboardingContext } from "./onboarding-provider";
import { Button } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { Input } from "~/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "~/components/ui/popover";
import { cn } from "lib/utils";
import { Illustrations } from "../ui/illustrations";
import { UserStatus } from "~/services/auth/type";
import { useToast } from "../ui/use-toast";
import { useRegister } from "~/hooks/auth/useRegister";
import { useRouter } from "next/navigation";
import { emailSchema, nameSchema } from "~/lib/validation/multistep-schemas";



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
      <div className="flex items-baseline justify-between">
        <div>
          <h1 className="text-2xl font-bold">
            🌟 What&apos;s your superstar name?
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
      {errors.name && (
        <p className="text-red-500 text-sm">{errors.name.message}</p>
      )}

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

export const SignUpForm = () => {
    const { formData, setFormData } = useOnboardingContext(); // Use context for form data management
    const { register, handleSubmit, formState: { errors } } = useForm({
      resolver: zodResolver(emailSchema),
      defaultValues: {
        email: formData.email || '',
      },
    });

    const { mutate, isPending } = useRegister();
    const { toast } = useToast();
    const router = useRouter();

    const onSubmit = async (data: any) => {
      const updatedFormData = { ...formData, ...data };
      setFormData(updatedFormData);
      mutate(updatedFormData, {
        onSuccess: (data: { Message: any; Status: any; Email: string | number | boolean; }) => {
          toast({ title: "Success", description: data.Message });
          switch(data.Status) {
            case UserStatus.Active:
                break;
            case UserStatus.AccountNotConfirmed:
              // Handle user not found, push to root path
              router.push(`/checkout-new?e=${encodeURIComponent(data.Email)}`);
              break;
            case UserStatus.PaymentRequired:
              router.push(`/checkout-new?e=${encodeURIComponent(data.Email)}`);
              break;
            case UserStatus.InputsbutNoDashboards:
              router.push(`/checkout-new?e=${encodeURIComponent(data.Email)}`);
              break
          }
        },
        onError: (error: any) => {
          let errorMessage = "An unexpected error occurred. please retry."; // Default message

          if (error.response && error.response.data && error.response.data.message) {
            errorMessage = error.response.data.message;
          }

          toast({
            title: "Error",
            description: errorMessage,
          });
        },
      });



    };

    return (
      <div className="flex flex-col items-center justify-between min-h-[600px] px-6 py-8">
        <form onSubmit={handleSubmit(onSubmit)}
            className="flex w-full flex-col items-center gap-8">
          <div className="flex flex-col items-center justify-center gap-4">
            <Illustrations.signUp className="w-48 h-48" />
            <p className="font-bold text-xl">✨ Step Into Your Custom Kitchen!</p>
          </div>
          <div className="w-full max-w-md">
            <Input
              {...register('email')}
              placeholder="Enter your email"
              disabled={isPending}
              startIcon={Icons.email}
              className="border-black py-4 text-base font-medium placeholder:text-gray-400"
            />
            {errors.email && <p className="text-red-500 px-2 mt-2">{errors.email.message}</p>}
          </div>

          <Button
            type="submit"
            disabled={isPending}
            className="flex w-full max-w-md flex-row gap-3 border-b-4 py-3 font-bold transition-transform hover:scale-95"
          >
            <span className="text-lg">Sign up</span>

            <Icons.loading
              className={cn("hidden size-5 animate-spin", {
                block: isPending,
              })}
            />
            <Icons.arrowRight
              className={cn("size-5", {
                hidden: isPending,
              })}
            />
          </Button>
          <div className="mt-auto pt-8">
            <div className="text-center p-4 bg-gray-50/30 rounded-3xl shadow-sm backdrop-blur-[2px]">
              <p className="text-gray-600 text-sm">
                If you need help or want to share your feedback, please contact us:
              </p>
              <a
                href="mailto:support@mealgenius.ai"
                className="inline-block mt-1 text-blue-500 text-sm hover:text-blue-600 transition-colors"
              >
                support@mealgenius.ai
              </a>
            </div>
          </div>
        </form>
      </div>
    );
  };


export const finalizeProfileSteps = {
  1: Name,
  2: SignUpForm,
};

export const FINALIZE_PROFILE_STEPS_COUNT = Object.keys(finalizeProfileSteps).length;