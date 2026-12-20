import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Bondis AR — Proton Bus Simulator Urbano",
    short_name: "Bondis AR",
    description:
      "Catálogo de bondis argentinos con vista previa, ficha, dueño y packs .zip con estructura real de mod para Proton Bus Simulator Urbano (Android y PC).",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#070b14",
    theme_color: "#070b14",
    lang: "es-AR",
    categories: ["games", "utilities"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png" },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
  };
}
