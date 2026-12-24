import "./globals.css";
import Catalog from "../components/Catalog";
import { loadCatalog } from "../lib/catalog";
import Header from "../components/Header";
import Footer from "../components/Footer";
import BottomNav from "../components/BottomNav";
import InstallPWA from "../components/InstallPWA";
import SwRegister from "../components/SwRegister";
import PathClass from "../components/PathClass";

export const metadata = {
  title: { default: "Lumina Dental — Buzëqeshja juaj, prioriteti ynë", template: "%s — Lumina Dental" },
  description: "Klinikë dentare premium në Prishtinë. Rezervo termin online, menaxho terminet dhe profilin tënd në aplikacionin tonë PWA.",
  manifest: "/manifest.webmanifest",
  icons: { icon: "/icon-192.png", apple: "/apple-touch-icon.png" },
  appleWebApp: { capable: true, title: "Lumina Dental", statusBarStyle: "black-translucent" },
};

export const dynamic = "force-dynamic";
export const viewport = { themeColor: "#0b2545", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default async function RootLayout({ children }) {
  const rows = await loadCatalog();
  return (
    <html lang="sq">
      <body>
        <Header />
        <main className="page"><Catalog rows={rows}>{children}</Catalog></main>
        <Footer />
        <BottomNav />
        <InstallPWA />
        <SwRegister />
        <PathClass />
      </body>
    </html>
  );
}
