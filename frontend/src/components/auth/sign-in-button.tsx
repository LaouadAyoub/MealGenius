import Link from "next/link";
import React, { FC } from "react";
import { Icons } from "../ui/icons";

const SignInButton: FC = () => {
  return (
    <Link
      href="/login-email"
      className="bg-[#F6DDD0] hover:bg-[#B4F1D4] flex items-center gap-2 rounded-full border-2 border-b-4 border-black px-4 py-1 h-10" // Updated here
    >
      <Icons.login className="size-5" />
      <span className="font-medium">Log in</span>
    </Link>
  );
};

export default SignInButton;
