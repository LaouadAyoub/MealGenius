import Link from "next/link";
import { redirect } from "next/navigation";
import { FC } from "react";
import ContinueToDashboard from "~/components/auth/continue-to-dashboard";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";
import { isValidConfirmationEmail } from "~/lib/actions/isValidConfirmationEmail";
import { UserStatus } from "~/services/auth/type";

type ConfirmAccountConfirmedPageProps = {
  searchParams: {
    token: string;
    userId: string;
  };
};

const ConfirmAccountConfirmedPage: FC<
  ConfirmAccountConfirmedPageProps
> = async ({ searchParams }) => {
  const confirmEmail = await isValidConfirmationEmail(
    searchParams.token,
    searchParams.userId,
  );
  if (confirmEmail.Status === UserStatus.Active)
    return (
      <main className="flex h-full flex-col items-center justify-between">
        <div className="flex size-full flex-col items-center gap-10 pt-5">
          <Illustrations.confirmAccount />
          <p className="text-center text-xl font-bold">
            Account activated successfully!
          </p>
        </div>
        <ContinueToDashboard
          token={searchParams.token}
          userId={searchParams.userId}
        />
      </main>
    );
  else redirect("/login-email");
};

export default ConfirmAccountConfirmedPage;
