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
import { UserStatus } from "~/services/auth/type";

const passwordResetSchema = z.object({
  password: z.string().min(8, {
    message: "Password must be at least 8 characters",
  }),
});

type ResetPasswordProps = {
  token: string;
};

const ResetPassword: FC<ResetPasswordProps> = ({ token }) => {
  const form = useForm<z.infer<typeof passwordResetSchema>>({
    resolver: zodResolver(passwordResetSchema),
    defaultValues: {
      password: "",
    },
  });

  const router = useRouter();
  const { mutate, isPending } = useResetPassword();
  const { toast } = useToast();

  async function onSubmit(values: z.infer<typeof passwordResetSchema>) {
    mutate(
      {
        Token: token,
        Password: values.password,
      },
      {
        onSuccess: (data) => {
          toast({
            description: "Password reset successfully!",
          });
          switch(data.Status) {
            case UserStatus.Active:
                console.log("Status status",data.Status);
                router.push(`/dashboard`);
                break;
            case UserStatus.UserNotFound:
              console.log("Status status",data.Status);
              // Handle user not found, push to root path
              router.push('/');
              break;
            case UserStatus.PaymentRequired:
              router.push(`/checkout-new?e=${encodeURIComponent(data.Email)}&t=${encodeURIComponent(data.Token)}`);
              break;
            default:
              router.push('/'); // Redirect to home or another default route
              break;
          }
        },
        onError: (error) => {
          toast({
            description: "Failed to reset password.",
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
                  placeholder="New Password"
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
          <span className="text-lg">Reset Password</span>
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

export default ResetPassword;
