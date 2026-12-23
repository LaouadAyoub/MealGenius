"use client";
import Link from "next/link";
import { Icons } from "../ui/icons";
import { FC, useEffect } from "react";
import { isValidConfirmationEmail } from "~/services/auth/auth.service";

type ContinueToDashboardProps = {
  token: string;
  userId: string;
};

const ContinueToDashboard: FC<ContinueToDashboardProps> = ({
  token,
  userId,
}) => {
  useEffect(() => {
    async function sendRequest() {
      await isValidConfirmationEmail(token, userId);
    }
    sendRequest();
  }, [token, userId]);

  return (
    <Link
      href="/dashboard"
      className="mt-6 flex w-full max-w-sm flex-row items-center justify-center gap-3 rounded-full border-2 border-b-4 border-black bg-[#F6DDD0] py-3 font-bold transition-transform hover:scale-95"
    >
      <p>Access my dashboard</p>
      <Icons.arrowRight className="size-5" />
    </Link>
  );
};

export default ContinueToDashboard;
