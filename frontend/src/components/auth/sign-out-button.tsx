"use client";

import { FC, PropsWithChildren } from "react";
import { Button } from "~/components/ui/button";
import { useLogout } from "~/hooks/auth/useLogout";
import { Icons } from "~/components/ui/icons";
import { cn } from "~/lib/utils";
import { useRouter } from "next/navigation";

const SignOutButton: FC<PropsWithChildren> = ({ children }) => {
  const { mutate, isPending } = useLogout();
  const router = useRouter();
  const handleLogout = () => {
    mutate(undefined, {
      onSuccess: () => {
        router.push("/");
      },
    });
  };
  return (
    <Button
      onClick={handleLogout}
      disabled={isPending}
      className="flex flex-row justify-between rounded-2xl border-black  bg-transparent py-3 hover:bg-transparent"
    >
      {children}
      <Icons.logout
        className={cn({
          hidden: isPending,
        })}
      />
      <Icons.loading
        className={cn("animate-spin", {
          hidden: !isPending,
        })}
      />
    </Button>
  );
};

export default SignOutButton;
