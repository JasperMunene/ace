import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Ace",
    short_name: "Ace",
    description: "Small feet. Big adventures.",
    start_url: "/",
    display: "standalone",
    theme_color: "#8ec5ee",
    background_color: "#eef6fd",
    icons: [
      { src: "/favicon/android-chrome-192x192.png", sizes: "192x192", type: "image/png" },
      { src: "/favicon/android-chrome-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
