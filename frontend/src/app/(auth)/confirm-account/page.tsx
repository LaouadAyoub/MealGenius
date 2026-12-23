import Link from "next/link";
import { redirect } from "next/navigation";
import { FC } from "react";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";
import { isValidConfirmationEmail } from "~/lib/actions/isValidConfirmationEmail";
import { UserStatus } from "~/services/auth/type";

type ConfirmAccountPageProps = {
  searchParams: {
    token: string;
    userId: string;
  };
};

const ConfirmAccountPage: FC<ConfirmAccountPageProps> = async ({
  searchParams,
}) => {
  const confirmEmail = await isValidConfirmationEmail(
    searchParams.token,
    searchParams.userId,
  );
  console.log("confirmEmail", confirmEmail);
  if (!confirmEmail || confirmEmail.isExpired) {
    redirect("/login-email");
  }

  const params = new URLSearchParams(searchParams).toString();
  console.log("confirmEmail", confirmEmail);
  if (confirmEmail.Status === UserStatus.Active)
    redirect(`/confirm-account/confirmed?${params}`);
  else if(confirmEmail.Status === UserStatus.PaymentRequired)
    redirect(`/checkout-new?e=${encodeURIComponent(confirmEmail.Email)}&t=${encodeURIComponent(confirmEmail.Token)}`);

  return (
    <main className="flex h-full flex-col items-center justify-between">
      <div className="flex size-full flex-col items-center gap-10 pt-10">
        <Illustrations.confirmAccount />
        <p className="max-w-[250px] text-center text-xl font-bold">
          Your email has been successfully verified!
        </p>
        <p className="rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 text-center text-lg">
          Let&apos;s create a password to <br />
          <strong>protect your account</strong> from the
          <br /> bad guys!
        </p>
      </div>
      <Link
        href={`/confirm-account/password?${params}`}
        className="mt-6 flex w-full max-w-sm flex-row items-center justify-center gap-3 rounded-full border-2 border-b-4 border-black bg-[#F6DDD0] py-3 font-bold transition-transform hover:scale-95"
      >
        <p>Continue</p>
        <Icons.arrowRight className="size-5" />
      </Link>
    </main>
  );
};

export default ConfirmAccountPage;
