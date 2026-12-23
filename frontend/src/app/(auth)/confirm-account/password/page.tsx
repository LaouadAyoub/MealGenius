import Link from "next/link";
import { redirect } from "next/navigation";
import { FC } from "react";
import ContinueToDashboard from "~/components/auth/continue-to-dashboard";
import ResetPassword from "~/components/auth/reset-password-form";
import SetupPassword from "~/components/auth/setup-password-form";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";
import { isValidConfirmationEmail } from "~/lib/actions/isValidConfirmationEmail";

type SetupPasswordPageProps = {
  searchParams: {
    userId: string;
  };
};


const SetupPasswordPage: FC<SetupPasswordPageProps> = ({ searchParams }) => {
  return (
    <main className="flex h-full flex-col items-center justify-between">
      <div className="flex size-full flex-col items-center gap-10 pt-5">
        <Illustrations.confirmAccount />
        <p className="text-center text-xl font-bold">
          Setup a Password
        </p>
        {
          typeof searchParams.userId === 'string' &&
          <SetupPassword userId={searchParams.userId} />
        }
      </div>
    </main>
  );
};

export default SetupPasswordPage;