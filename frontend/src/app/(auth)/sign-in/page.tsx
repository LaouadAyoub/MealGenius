import Link from "next/link";
import { FC } from "react";
import SignInForm from "~/components/auth/sign-in-form";
import { Icons } from "~/components/ui/icons";
import { Illustrations } from "~/components/ui/illustrations";

const LoginPage: FC = () => {
  return (
    <main className="flex h-full w-full flex-col">
      <div className="relative flex items-center justify-center p-3 pb-12">
        <div className="absolute left-0 flex h-full items-center justify-center">
          <Link href="/">
            <Icons.arrowLeft className="transition-transform hover:scale-110" />
          </Link>
        </div>
        <span className="text-lg font-bold">Login</span>
      </div>
      <SignInForm />
      <div className="flex size-full items-center justify-center p-5">
        <Illustrations.login />
      </div>
    </main>
  );
};

export default LoginPage;
