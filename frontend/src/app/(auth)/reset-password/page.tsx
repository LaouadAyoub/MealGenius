import Link from "next/link";
import { redirect } from "next/navigation";
import { FC } from "react";
import ContinueToDashboard from "~/components/auth/continue-to-dashboard";
import ResetPassword from "~/components/auth/reset-password-form";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";
import { isValidConfirmationEmail } from "~/lib/actions/isValidConfirmationEmail";

type ResetPasswordPageProps = {
  searchParams: {
    token: string;
  };
};


const ResetPasswordPage: FC<ResetPasswordPageProps> = ({ searchParams }) => {
  return (
    <main className="flex h-full flex-col items-center justify-between">
      <div className="flex size-full flex-col items-center gap-10 pt-5">
        <Illustrations.confirmAccount />
        <p className="text-center text-xl font-bold">

          Reset Password
        </p>
        {
          typeof searchParams.token === 'string' &&
          <ResetPassword token={searchParams.token} />
        }
      </div>
    </main>
  );
};

export default ResetPasswordPage;