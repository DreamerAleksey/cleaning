import type { MetadataRoute } from "next";

import { company } from "@/lib/content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.name} — клининг в Минске`,
    short_name: company.name,
    description: company.description,
    start_url: "/",
    display: "standalone",
    lang: "ru-BY",
    background_color: "#f3efe6",
    theme_color: "#3f4a38",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}
