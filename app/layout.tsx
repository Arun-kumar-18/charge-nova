import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import WhatsAppButton from "../components/WhatsAppButton";
import { withBasePath } from "../lib/basePath";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "ChargeNova | Powering Every Journey Ahead",
  description:
    "Your trusted partner for EV charging solutions across Kerala & Karnataka — home chargers, apartments, offices, and commercial charging stations.",
  keywords:
    "EV charger installation, ChargeNova, electric vehicle charging, Kerala, Karnataka, home EV charger, commercial EV charging",
  icons: {
    icon: withBasePath("/images/cn_icon.png"),
    apple: withBasePath("/images/cn_icon.png"),
  },
  openGraph: {
    title: "ChargeNova | Powering Every Journey Ahead",
    description:
      "Your trusted partner for EV charging solutions across Kerala & Karnataka — home chargers, apartments, offices, and commercial charging stations.",
    images: [
      {
        url: withBasePath("/images/cn_icon.png"),
        alt: "ChargeNova Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ChargeNova | Powering Every Journey Ahead",
    description: "Your trusted partner for EV charging solutions across Kerala & Karnataka.",
    images: [withBasePath("/images/cn_icon.png")],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans antialiased bg-nova-sky text-nova-navy">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
