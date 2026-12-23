import Link from "next/link";
import { FC, PropsWithChildren } from "react";
import { Icons } from "~/components/ui/icons";
import MainCard from "~/components/ui/main-card";

const AuthLayout: FC<PropsWithChildren> = ({ children }) => {
  return (
    <MainCard>
      <div className="flex flex-col items-center justify-center px-5 py-3">
        <div className="flex size-full flex-col">
          <nav className="flex items-center justify-between">
            <Link href="/">
              <Icons.logo />
            </Link>
          </nav>
          {children}
        </div>
      </div>
    </MainCard>
  );
};

export default AuthLayout;
