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
import { PasswordInput } from "~/components/ui/password-input";
import Link from "next/link";
import { CheckboxV2 } from "~/components/ui/checkbox-v2";
import { useLogin } from "~/hooks/auth/useLogin";
import { cn } from "~/lib/utils";
import { useToast } from "~/components/ui/use-toast";
import { useRouter } from "next/navigation";

const signInFormSchema = z.object({
  usernameOrEmail: z
    .string({
      required_error: "Username or email is required",
    })
    .min(3, {
      message: "Username or email is too short",
    }),
  password: z
    .string({
      required_error: "Password is required",
    })
    .min(1, {
      message: "Password is required",
    }),
  rememberPassword: z.boolean().default(false),
});

const SignInForm: FC = () => {
  const form = useForm<z.infer<typeof signInFormSchema>>({
    resolver: zodResolver(signInFormSchema),
    defaultValues: {
      password: "",
      usernameOrEmail: "",
      rememberPassword: false,
    },
  });
  const { mutate, isPending } = useLogin();
  const { toast } = useToast();
  const router = useRouter();

  async function onSubmit(values: z.infer<typeof signInFormSchema>) {
    mutate(
      {
        Password: values.password,
        Username: values.usernameOrEmail,
      },
      {
        onSuccess: (data) => {
          toast({
            title: "Success",
            description: "You have successfully logged in",
          });
          router.push("/dashboard");
        },
        onError: (error) => {
          console.log("Login error:", error);
          toast({
            title: "Error",
            description: error.message,
            variant: "destructive",
          });
          form.setError("password", {
            type: "manual",
            message: "Invalid username or password",
          });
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
          name="usernameOrEmail"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormControl>
                <Input
                  disabled={isPending}
                  startIcon={Icons.user}
                  className=" border-black text-base font-medium placeholder:text-gray-400"
                  placeholder="Username or Email"
                  {...field}
                />
              </FormControl>
            </FormItem>
          )}
        />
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
        <FormField
          control={form.control}
          name="rememberPassword"
          render={({ field }) => (
            <FormItem className="w-full">
              <div className="flex flex-row items-center justify-between px-2">
                <div className="flex items-center space-x-2">
                  <FormControl>
                    <CheckboxV2
                      disabled={isPending}
                      checked={field.value}
                      onCheckedChange={field.onChange}
                    />
                  </FormControl>
                  <label
                    htmlFor="terms1"
                    onClick={() => {
                      field.onChange(!field.value);
                    }}
                    className="select-none text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                  >
                    Remember password
                  </label>
                </div>
                <Link
                  href="/forgot-password"
                  className="text-sm font-bold hover:underline"
                >
                  Forget password
                </Link>
              </div>
            </FormItem>
          )}
        />

        <Button
          type="submit"
          disabled={isPending}
          className="mt-6 flex w-full max-w-sm flex-row gap-3 border-b-4 py-3 font-bold transition-transform hover:scale-95 "
        >
          <span className="text-lg">Login</span>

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

export default SignInForm;
