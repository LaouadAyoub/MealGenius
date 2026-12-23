"use client";

import { FC } from "react";
import { useRouter } from "next/navigation";
import { Button } from "~/components/ui/button";
import { Icons } from "~/components/ui/icons";
import { useToast } from "~/components/ui/use-toast";
import { useConfirmAccess } from "~/hooks/auth/useConfirmPayment";
import { UserStatus } from "~/services/auth/type";


interface ConfirmPaymentProps {
  token: string;
}
const ConfirmPaymentComponent: FC<ConfirmPaymentProps> = ({ token }) => {
    const router = useRouter();
    const { mutate, isPending } = useConfirmAccess();
    const { toast } = useToast();

    async function handleAccessDashboard() {
        mutate(
          { Token: token }, // Passing the token as an argument to the API call
          {
            onSuccess: (data) => {
              toast({ title: "Success", description: data.Message });

              switch (data.Status) {
                case UserStatus.Active:
                  console.log("Status status", data.Status);
                  router.push(`/dashboard`);
                  break;
                case UserStatus.UserNotFound:
                  console.log("Status status", data.Status);
                  // Handle user not found, push to root path
                  router.push("/");
                  break;
                case UserStatus.PasswordNotSet:
                  router.push(
                    `/confirm-account/password?userId=${encodeURIComponent(data.Token)}`,
                  );
                  break;
                default:
                  router.push("/"); // Redirect to home or another default route
                  break;
              }
            },
            onError: () => {
              toast({
                description: "Failed to authenticate.",
                variant: "destructive",
              });
            },
          },
        );
    }

    return (
        <div className="flex justify-center p-6">
            <Button
                type="button"
                onClick={handleAccessDashboard}
                disabled={isPending}
                className="flex w-full max-w-sm items-center justify-center gap-3 border-b-4 py-3 font-bold transition-transform hover:scale-95"
            >
                <span className="text-lg">Continue</span>
                <Icons.loading
                    className={`size-5 animate-spin ${isPending ? 'block' : 'hidden'}`}
                />
                <Icons.arrowRight
                    className={`size-5 ${isPending ? 'hidden' : 'block'}`}
                />
            </Button>
        </div>
    );
};

export default ConfirmPaymentComponent;