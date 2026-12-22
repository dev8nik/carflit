import { SITE } from "@/lib/site";

export default function manifest() {
  return {
    name: `${SITE.name} – Car Shifting Across India`,
    short_name: SITE.name,
    start_url: "/",
    display: "standalone",
    background_color: "#EEF1F6",
    theme_color: "#0B1F3A",
    icons: [
      { src: "/brand/carflit-icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/brand/carflit-icon-1024.png", sizes: "1024x1024", type: "image/png" },
    ],
  };
}
