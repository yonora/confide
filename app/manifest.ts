import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Confide",
    short_name: "Confide",
    description: "Private journal with a Freedom Wall",
    start_url: "/",
    display: "standalone",        
    background_color: "#f6f3ee",
    theme_color: "#c98d67",         
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}