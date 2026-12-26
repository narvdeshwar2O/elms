import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Kamla Nursing and Paramedical Institute",
    short_name: "Kamla Nursing",
    description:
      "Kamla Nursing and Paramedical Institute, Goraha, Kasganj — GNM (60 Seats), B.Sc. Nursing (60 Seats), Notices & Campus ERP.",
    start_url: "/",
    display: "standalone",
    background_color: "#f8fafc",
    theme_color: "#1d4ed8",
    icons: [
      {
        src: "/logo.jpg",
        sizes: "any",
        type: "image/jpeg",
      },
    ],
  };
}
