import { FC, PropsWithChildren } from "react";
import { ReactQueryClientProvider } from "./react-query-provider";

const Providers: FC<PropsWithChildren> = ({ children }) => {
  return <ReactQueryClientProvider>{children}</ReactQueryClientProvider>;
};

export default Providers;
