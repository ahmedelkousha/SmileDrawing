import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "مركز رسمة الابتسامة لطب وتجميل الأسنان | Smile Drawing Dental Center",
    short_name: "Smile Drawing",
    description:
      "مركز رسمة الابتسامة لطب وتجميل الأسنان في جدة: زراعة الأسنان، التقويم، التبييض، تصميم الابتسامة وطب أسنان الأطفال.",
    start_url: "/ar",
    display: "standalone",
    background_color: "#092A35",
    theme_color: "#092A35",
    icons: [
      {
        src: "/icon-192x192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/icon-512x512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}
