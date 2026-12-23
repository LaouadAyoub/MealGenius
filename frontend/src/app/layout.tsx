import "~/styles/globals.css";

import localFont from "next/font/local";
import Providers from "~/components/providers";
import { Toaster } from "~/components/ui/toaster";
import { Metadata } from "next";

const inter = localFont({
  src: "./fonts/inter-latin.woff2",
  weight: "100 900",
  display: "swap",
});

const plusJakartaSans = localFont({
  src: "./fonts/plus-jakarta-sans-latin.woff2",
  variable: "--plus-jakarta-sans",
  weight: "200 800",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    absolute: "MealGenius",
    template: "%s | MealGenius",
  },
  description: "",
  icons: [{ rel: "icon", type: "image/svg+xml", url: "/Icon3.svg" }],
  // icon as .ico favicon.ico
  // { rel: "icon", type: "image/x-icon", url: "/favicon.ico" }
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html className="min-h-[100dvh]" lang="en">
      <body
        className={`min-h-[100dvh] ${inter.className} ${plusJakartaSans.variable}`}
      >
        <Providers>
          {children}
          <Toaster />
        </Providers>
      </body>
    </html>
  );
}
