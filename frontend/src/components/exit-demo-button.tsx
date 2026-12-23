"use client";

import { FC } from "react";
import { Button } from "~/components/ui/button";
import { useRouter } from "next/navigation";
import { useToast } from "~/components/ui/use-toast";
import { useLogout } from "~/hooks/auth/useLogout"; // Assuming you have a logout hook

const ExitDemoButton: FC = () => {
  const router = useRouter();
  const { toast } = useToast();
  const { mutate: logoutMutate } = useLogout();

  const handleExitDemo = () => {
    logoutMutate(undefined, {
      onSuccess: () => {
        localStorage.removeItem('isDemo');
        localStorage.removeItem('userEmail');
        toast({ title: "Success", description: "Exited demo mode" });
        router.push('/onboarding/discovering-you');
      },
      onError: (error) => {
        toast({ title: "Error", description: "Failed to exit demo mode", variant: "destructive" });
      },
    });
  };

  return (
    <Button
      onClick={handleExitDemo}
      className="bg-[#F6DDD0] hover:bg-[#B4F1D4] text-black text-base font-bold font-bold rounded-full border-2 border-b-4 border-black mr-10 -ml-7 mt-2 px-8 py-2"
    >
      Get yours now !
    </Button>
  );
};

export default ExitDemoButton;