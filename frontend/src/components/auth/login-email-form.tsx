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
import Link from "next/link";
import { CheckboxV2 } from "~/components/ui/checkbox-v2";
import { useLoginEmail } from "~/hooks/auth/useLogin";
import { cn } from "~/lib/utils";
import { useToast } from "~/components/ui/use-toast";
import { useRouter } from "next/navigation";
import axios from "axios";
import { LoginEmailResponse, UserStatus } from "~/services/auth/type";

const loginEmailFormSchema = z.object({
  EmailOrUsername: z
    .string({
      required_error: "Username or email is required",
    })
    .min(3, {
      message: "Username or email is too short",
    })
});

const LoginEmailForm: FC = () => {
  const form = useForm<z.infer<typeof loginEmailFormSchema>>({
    resolver: zodResolver(loginEmailFormSchema),
    defaultValues: {
      EmailOrUsername: "",
    },
  });
  const { mutate, isPending } = useLoginEmail();
  const { toast } = useToast();
  const router = useRouter();

  async function onSubmit(values: z.infer<typeof loginEmailFormSchema>) {
    mutate(
      {
        EmailOrUsername: values.EmailOrUsername,
      },
      {
        onSuccess: (data) => {
          toast({
            title: "Success",
            description: data.Message,
          });

        switch(data.Status) {
          case UserStatus.Active:
              console.log("Status status",data.Status);

              router.push(`/login-password?email=${encodeURIComponent(data.Email)}`);
              break;
          // Add other cases as necessary
          default:
              // Handle unknown status
              router.push('/'); // Redirect to home or another default route
              break;
      }
        },
        onError: (error) => {
          if (axios.isAxiosError(error)) {
            const errorMessage = (error.response?.data as LoginEmailResponse)?.Message ?? "An unexpected error occurred";
            toast({
              title: "Error",
              description: errorMessage,
              variant: "destructive",
            });
            form.setError("EmailOrUsername", {
              type: "manual",
              message: errorMessage,
            });
          } else {
            // Handle non-Axios errors (if any)
            toast({
              title: "Error",
              description: "An unexpected error occurred",
              variant: "destructive",
            });
          }
        },
      },
    );
  }

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col items-center gap-6"
      >
        <FormField
          control={form.control}
          name="EmailOrUsername"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormControl>
                <Input
                  disabled={isPending}
                  startIcon={Icons.email}
                  className=" border-black text-base font-medium placeholder:text-gray-400"
                  placeholder="Type Your Email"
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
          className="mt-6 flex w-full max-w-sm flex-row gap-3 border-b-4 py-3 font-bold transition-transform hover:scale-95 "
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

export default LoginEmailForm;
