import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "DriveGPT — Teaching AI to Drive",
    short_name: "DriveGPT",
    description: "Open-world virtual autonomous driving simulator.",
    start_url: "/",
    display: "standalone",
    background_color: "#080d12",
    theme_color: "#080d12",
    icons: [{ src: "/favicon.svg", sizes: "any", type: "image/svg+xml" }]
  };
}