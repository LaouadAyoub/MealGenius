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
import { useSetupUsername } from "~/hooks/auth/useConfirmEmail";

const usernameFormSchema = z.object({
  username: z.string({
    required_error: "Username is required",
  }),
});

type ConfirmEmailUsernameFormProps = {
  userId: string;
  token: string;
};

const ConfirmEmailUsernameForm: FC<ConfirmEmailUsernameFormProps> = ({
  userId,
  token,
}) => {
  const form = useForm<z.infer<typeof usernameFormSchema>>({
    resolver: zodResolver(usernameFormSchema),
    defaultValues: {
      username: "",
    },
  });
  const router = useRouter();
  const { mutate, isPending } = useSetupUsername();
  const { toast } = useToast();
  async function onSubmit(values: z.infer<typeof usernameFormSchema>) {
    mutate(
      {
        UserId: userId,
        UserName: values.username,
      },
      {
        onSuccess: (data) => {
          toast({
            description: data.Message,
          });
          router.push(
            `/confirm-account/confirmed?userId=${userId}&token=${token}`,
          );
        },
        onError: (error) => {
          toast({
            description: "Username is already taken",
            variant: "destructive",
          });
          form.setError("username", {
            message: "Username is already taken, please try another one",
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
          name="username"
          render={({ field }) => (
            <FormItem className="w-full">
              <FormControl>
                <Input
                  disabled={isPending}
                  startIcon={Icons.user}
                  className=" border-black py-4 text-base font-medium placeholder:text-gray-400"
                  placeholder="Enter your username"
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

export default ConfirmEmailUsernameForm;
