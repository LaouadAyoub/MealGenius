"use client";

import { FC, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import z from "zod";
import { Button } from "~/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormMessage } from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Icons } from "~/components/ui/icons";
import { useForgotPassword, useLoginPassword } from "~/hooks/auth/useLogin"; // Assuming you have a hook for password login
import { useToast } from "~/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { PasswordInput } from "../ui/password-input";
import { CheckboxV2 } from "../ui/checkbox-v2";
import Link from "next/link";
import { UserStatus } from "~/services/auth/type";

const loginPasswordFormSchema = z.object({
  Email: z.string().email(),
  Password: z.string().min(1, "Password is required"),
  rememberPassword: z.boolean().default(false),
});

interface LoginPasswordFormProps {
  email: string;
}

const LoginPasswordForm: FC<LoginPasswordFormProps> = ({ email }) => {
  const form = useForm({
    resolver: zodResolver(loginPasswordFormSchema),
    defaultValues: {
      Email: email,
      Password: "",
      rememberPassword: false,
    },
  });


  const { toast } = useToast();
  const router = useRouter();

  const { mutate: forgotPasswordMutate } = useForgotPassword();
  const { mutate: loginMutate, isPending: isPending } = useLoginPassword(); // Assuming useLoginPassword hook is correctly defined and imported

  const handleForgotPasswordClick = async (e: React.MouseEvent) => {
    e.preventDefault(); // Prevent default link behavior
    forgotPasswordMutate(email, {
      onSuccess: () => {
        toast({
          title: "Email Sent",
          description: "Check your email for the magic link to reset your password.",
        });
      },
      onError: (error) => {
        toast({
          title: "Error",
          description: error.message || "Failed to send magic link.",
          variant: "destructive",
        });
      },
    });
  };

  // Your existing onSubmit function
  async function onSubmit(values: z.infer<typeof loginPasswordFormSchema>) {
    loginMutate({
      Email: values.Email,
      Password: values.Password,
    }, {
      onSuccess: (data) => {
        toast({ title: "Success", description: data.Message });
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
        toast({ title: "Error", description: error.Message || "Invalid username or password", variant: "destructive" });
        form.setError("Password", { type: "manual", message: "Invalid username or password" });
      },
    });
  }
  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col items-center gap-6">
        <FormField
          control={form.control}
          name="Email"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormControl>
                <Input {...field} disabled={true} className="text-base font-medium placeholder:text-black" />
              </FormControl>
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="Password"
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
                {/* <div className="flex items-center space-x-2">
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
                    Keep me signed in !
                  </label>
                </div> */}
                <a href="#"
                onClick={handleForgotPasswordClick}
                className="text-center w-full text-sm font-bold hover:underline">
                Forgot password? Receive a magic link!
                </a>
              </div>
            </FormItem>
          )}
        />
        <Button
          type="submit"
          disabled={isPending}
          className="mt-6 flex w-full max-w-sm flex-row gap-3 border-b-4 py-3 font-bold transition-transform hover:scale-95"
        >
          <span className="text-lg">Login</span>
        </Button>
      </form>
    </Form>
  );
};

export default LoginPasswordForm;
