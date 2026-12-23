"use client";
import { FC } from "react";
import { Button } from "~/components/ui/button";
import { useDemoLogin } from "~/hooks/auth/useLogin";
import { useToast } from "~/components/ui/use-toast";
import { useRouter } from "next/navigation";
import { UserStatus } from "~/services/auth/type";

const DEMO_EMAIL = "chris@example.com";


const DemoButton: FC = () => {
  const { mutate: demoLoginMutate, isPending } = useDemoLogin();
  const { toast } = useToast();
  const router = useRouter();

  const handleDemoLogin = () => {
    demoLoginMutate(undefined, {
      onSuccess: (data) => {
        toast({ title: "Success", description: "Logged in as demo user" });

        // Store user information in local storage if demo user
        if (data.Email === DEMO_EMAIL) {
          localStorage.setItem('userEmail', data.Email);
          localStorage.setItem('isDemo', 'true');
        }
        switch(data.Status) {
          case UserStatus.Active:
            router.push(`/dashboard`);
            break;
          default:
            router.push('/');
            break;
        }
      },
      onError: (error) => {
        toast({ title: "Error", description: error.Message || "Demo login failed", variant: "destructive" });
      },
    });
  };

  return (
    <Button
      onClick={handleDemoLogin}
      disabled={isPending}
      className="flex bg-[#B4F1D4] hover:bg-[#B4F1D4] max-w-sm flex-row gap-2 border-2 border-b-4 border-black py-3 h-10 font-bold transition-transform hover:scale-95"
    >
      <span className="text-lg">View Demo</span>
    </Button>
  );
};

export default DemoButton;
