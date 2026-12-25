import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "SozoRock Health",
    short_name: "SozoRock Health",
    description:
      "Licensed care, screenings and health education close to home in New York, and health data for every U.S. county.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#071d3b",
    icons: [
      {
        src: "/brand/health-icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      { src: "/icon.png", sizes: "512x512", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
