import "~/styles/globals.css";

import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import Providers from "~/components/providers";
import { Toaster } from "~/components/ui/toaster";
import { Metadata } from "next";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--plus-jakarta-sans",
  weight: ["200", "300", "400", "500", "600", "700", "800"],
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
