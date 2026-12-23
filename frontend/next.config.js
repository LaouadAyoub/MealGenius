/** @type {import("next").NextConfig} */
const config = {
  images: {
    remotePatterns: [
      {
        hostname: "via.placeholder.com",
      },
      {
        hostname: "mealgenius1.blob.core.windows.net",
      },
      {
        hostname: "images.unsplash.com",
      },
    ],
  },
};

export default config;
