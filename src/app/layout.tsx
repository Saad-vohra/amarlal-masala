import type { Metadata, Viewport } from "next";
import { Allura, Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import AnnouncementBar from "@/components/AnnouncementBar";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });
const allura = Allura({ subsets: ["latin"], weight: "400", variable: "--font-allura", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title: {
    default: "Amarlal Masala — Experience the Perfect Taste | Since 1992",
    template: "%s | Amarlal Masala",
  },
  description:
    "Amarlal Masala is a Godhra, Gujarat based food and spices company established in 1992 — grounded and blended spices, papad, instant flours, instant mixes and SoyaKesar soya chunks.",
  keywords: ["Amarlal Masala", "Indian spices", "Gujarat masala", "Godhra", "chilli powder", "garam masala", "papad", "Varun", "SoyaKesar"],
  icons: { icon: "/images/logo/amarlal-logo.webp" },
  openGraph: {
    type: "website",
    siteName: "Amarlal Masala",
    images: ["/images/products/grounded-spices/chilli-powder.webp"],
  },
};

export const viewport: Viewport = { themeColor: "#123d2e", width: "device-width", initialScale: 1, viewportFit: "cover" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cormorant.variable} ${manrope.variable} ${allura.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-ivory focus:px-4 focus:py-2">
          Skip to content
        </a>
        <AnnouncementBar />
        <Navbar />
        <main id="main">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
