import localFont from "next/font/local";

export const sarabun = localFont({
  src: [
    { path: "./sarabun-latin-400.woff2", weight: "400" },
    { path: "./sarabun-latin-700.woff2", weight: "700" },
    { path: "./sarabun-latin-800.woff2", weight: "800" },
  ],
  display: "swap",
});
