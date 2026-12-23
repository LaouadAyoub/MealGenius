import Link from "next/link";
import { redirect } from "next/navigation";
import { FC } from "react";
import ConfirmPaymentComponent from "~/components/auth/confirm-payment-component";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";
import { isValidConfirmationEmail } from "~/lib/actions/isValidConfirmationEmail";

type ConfirmPaymentPageProps = {
  searchParams: {
    token: string;
  };
};

const ConfirmPaymentPage: FC<ConfirmPaymentPageProps> = async ({
  searchParams,
}) => {
  return (
    <main className="flex h-full flex-col items-center justify-between">
      <div className="flex size-full flex-col items-center gap-10 pt-10">
        <Illustrations.confirmAccount />
        <p className="max-w-[250px] text-center text-xl font-bold">
          Your payment has been successfully verified!
        </p>
        <p className="rounded-lg border border-[#ffebe0] bg-[#fff6f1] p-2 px-4 text-center text-lg">
            <strong>Thank you</strong> for choosing MealGenius !
        </p>
      </div>
      <ConfirmPaymentComponent token={searchParams.token} />

    </main>
  );
};

export default ConfirmPaymentPage;
