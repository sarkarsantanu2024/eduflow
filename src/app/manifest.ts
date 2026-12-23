import type { MetadataRoute } from "next";

/**
 * The web app manifest (/manifest.webmanifest). The Google Play app (android/)
 * is this site in a Trusted Web Activity; the manifest gives the installed
 * website the same name, colours and icons.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "EduFlow — Institute Management",
    short_name: "EduFlow",
    description: "Students, fees, attendance and WhatsApp reminders for coaching and activity centres.",
    start_url: "/login",
    scope: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#F4F0E8",
    theme_color: "#EA580C",
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
