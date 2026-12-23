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
import { Input } from "~/components/ui/input";
import { Icons } from "~/components/ui/icons";
import { cn } from "~/lib/utils";
import { useToast } from "~/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { useSetupPassword } from "~/hooks/auth/useConfirmEmail";
import { PasswordInput } from "../ui/password-input";

const passwordFormSchema = z.object({
  password: z.string({
    required_error: "Password is required",
  }),
});

type ConfirmEmailPasswordFormProps = {
  userId: string;
  token: string;
};

const ConfirmEmailPasswordForm: FC<ConfirmEmailPasswordFormProps> = ({
  userId,
  token,
}) => {
  const form = useForm<z.infer<typeof passwordFormSchema>>({
    resolver: zodResolver(passwordFormSchema),
    defaultValues: {
      password: "",
    },
  });
  const router = useRouter();
  const { mutate, isPending } = useSetupPassword();
  const { toast } = useToast();
  async function onSubmit(values: z.infer<typeof passwordFormSchema>) {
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
          router.push(
            `/confirm-account/username?userId=${userId}&token=${token}`,
          );
        },
        onError: (error) => {
          toast({
            description: "Password is weak",
            variant: "destructive",
          });
          form.setError("password", {
            type: "manual",
            message: "Password is weak. Please try with a stronger password.",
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
                  placeholder="Password"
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
          <span className="text-lg">Continue</span>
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

export default ConfirmEmailPasswordForm;
