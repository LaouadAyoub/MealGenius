"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { FC } from "react";
import { Button } from "~/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from "~/components/ui/form";
import { PasswordInput } from "../ui/password-input";
import { Icons } from "~/components/ui/icons";
import { cn } from "~/lib/utils";
import { useToast } from "~/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useResetPassword } from "~/hooks/auth/useResetPassword";
import { useSetupPassword } from "~/hooks/auth/useConfirmEmail";

const setupPasswordSchema = z.object({
  password: z.string().min(8, {
    message: "Password must be at least 8 characters",
  }),
});

type SetupPasswordProps = {
  userId: string;
};

const SetupPassword : FC<SetupPasswordProps> = ({ userId }) => {
  const form = useForm<z.infer<typeof setupPasswordSchema>>({
    resolver: zodResolver(setupPasswordSchema),
    defaultValues: {
      password: "",
    },
  });

  const router = useRouter();
  const { mutate, isPending } = useSetupPassword();
  const { toast } = useToast();

  async function onSubmit(values: z.infer<typeof setupPasswordSchema>) {
    mutate(
      {
        UserId: userId,
        Password: values.password,
      },
      {
        onSuccess: (data) => {
          toast({
            description: data.Message,
          });
          router.push(`/checkout-new?e=${encodeURIComponent(data.Email)}&t=${encodeURIComponent(userId)}`);
        },
        onError: (error) => {
          toast({
            description: "Failed to setup password.",
            variant: "destructive",
          });
          form.setError("password", {
            type: "manual",
            message: "An error occurred. Please try again.",
          });
        },
      },
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex size-full flex-col items-center justify-between gap-6"
      >
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormControl>
                <PasswordInput
                  disabled={isPending}
                  startIcon={Icons.lock}
                  className=" border-black py-4 text-base font-medium placeholder:text-gray-400"
                  placeholder="Setup Password"
                  {...field}
                />
              </FormControl>
              <FormMessage className="px-2" />
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isPending}
          className="flex w-full max-w-sm flex-row gap-3 border-b-4 py-3 font-bold transition-transform hover:scale-95"
        >
          <span className="text-lg">Setup a Password</span>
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
      </form>
    </Form>
  );
};

export default SetupPassword;
