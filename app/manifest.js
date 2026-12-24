export default function manifest() {
  return {
    id: "/",
    name: "Lumina Dental — Klinikë Dentare",
    short_name: "Lumina Dental",
    description: "Buzëqeshja juaj, prioriteti ynë. Rezervo termin online, menaxho terminet dhe profilin tënd.",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["standalone", "minimal-ui"],
    orientation: "portrait-primary",
    lang: "sq",
    dir: "ltr",
    background_color: "#0b2545",
    theme_color: "#0b2545",
    categories: ["medical", "health", "lifestyle"],
    icons: [
      { src: "/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icon-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    shortcuts: [
      { name: "Rezervo termin", short_name: "Rezervo", url: "/rezervo", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
      { name: "Shërbimet", short_name: "Shërbimet", url: "/sherbimet", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
      { name: "Terminet e mia", short_name: "Terminet", url: "/terminet", icons: [{ src: "/icon-192.png", sizes: "192x192" }] },
    ],
  };
}
