"use client";

import { z, number } from 'zod';
import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { FC } from "react";
import { StarIcon } from '@heroicons/react/solid';
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import { Icons } from "~/components/ui/icons";
import { useFeedback } from "~/hooks/dashboard/useFeedback";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "~/components/ui/form";
import { useToast } from "~/components/ui/use-toast";
import { cn } from "~/lib/utils";
import { Textarea } from "../ui/textarea";
import { Sarabun } from "next/font/google";
import clsx from "clsx";
import { useRouter } from "next/navigation";

const sarabun = Sarabun({ weight: ["800"], subsets: ["latin"] });

const feedbackSchema = z.object({
  rating: number().min(1, 'Rating is required').max(5, 'Rating must be less than or equal to 5'),
  like: z.string().min(1, "Please describe what did you like about MealGenius."),
  improvement: z.string().min(1, "Please share your suggestions for improvement."),
});


const FeedbackScreen: FC = () => {
  const form = useForm<z.infer<typeof feedbackSchema>>({
    resolver: zodResolver(feedbackSchema),
    defaultValues: {
      rating: 3,
      like: '',
      improvement: '',
    },
  });
  const { mutate, isPending } = useFeedback();
  const { toast } = useToast();

  const router = useRouter();

  async function onSubmit(values: z.infer<typeof feedbackSchema>) {
    mutate(
      {
        rating: values.rating,
        like: values.like,
        improvement: values.improvement,
      },
      {
        onSuccess: (data) => {
          toast({
            title: "Success",
            description: "You have successfully submitted your feedback",
          });
          router.push("/feedback/feedback-success");
        },
        onError: (error) => {
          toast({
            title: "Error",
            description: error.message,
            variant: "destructive",
          });
        },
      },
    );
  }

  return (
    <Form
    {...form}>
    <form
      onSubmit={form.handleSubmit(onSubmit)}
      className="flex flex-col items-center gap-4 md:gap-6 px-4"
      >
      <div className="font-plus-jakarta items-center text-center justify-between text-base md:text-lg rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 py-3 text-center mx-3 md:mx-6 items-center">
        <h1 className="text-base md:text-lg font-bold">How many stars would you give us??</h1>
        <FormField
          control={form.control}
          name="rating"
          render={({ field: { onChange, value } }) => (
            <FormControl>
              <div className="flex mb-4 items-center justify-center w-full">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon
                    key={star}
                    className={`h-7 w-7 ${star <= value ? 'text-[#FCBC08] border-black' : 'text-gray-300'} cursor-pointer`}
                    onClick={() => onChange(star)} // Set the rating value
                  />
                ))}
              </div>
            </FormControl>
          )}
        />
      </div>

      <div className="font-plus-jakarta items-center text-center justify-between text-base md:text-lg rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 py-3 text-center mx-3 md:mx-6 items-center">
        <h1 className="text-base md:text-lg font-bold">😊 What do you like the most about MealGenius?</h1>
        <FormField
          control={form.control}
          name="like"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormControl>
                <Textarea
                  disabled={isPending}
                  className=" border-black text-base font-medium placeholder:text-gray-400"
                  placeholder="Please describe what did you like about MealGenius."
                  {...field}
                />

              </FormControl>
            </FormItem>
          )}
        />
      </div>

      <div className="font-plus-jakarta items-center text-center justify-between text-base md:text-lg rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 py-3 text-center mx-3 md:mx-6 items-center">
      <h1 className="text-base md:text-lg font-bold">🤔 What should we improve more on MealGenius?</h1>
      <FormField
        control={form.control}
        name="improvement"
        render={({ field }) => (
          <FormItem className="w-full">
            <FormControl>
            <Textarea
                disabled={isPending}
                className=" border-black text-base font-medium placeholder:text-gray-400"
                placeholder="Describe what you dislike and share your suggestions with us.."
                {...field}
              />
            </FormControl>
            <FormMessage className="px-2" />
          </FormItem>
        )}
      />
      </div>


      <Button
        type="submit"
        disabled={isPending}
        className="mt-2 md:mt-6 flex w-full max-w-sm flex-row gap-3 border-b-4 py-3 font-bold transition-transform hover:scale-95 "
      >
        <span className="text-lg">Submit your feedback</span>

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
      <div className="font-plus-jakarta text-base md:text-lg rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 py-3 text-center mx-3  md:mx-6 items-center">
      <p>If you <strong>need help</strong> or want to share your feedback, please <strong>contact us</strong>:</p>
        <a href="" className="text-blue-500 underline"><strong>support@example.invalid</strong></a>
        </div>
    </form>
  </Form>
  );
};

export default FeedbackScreen;
