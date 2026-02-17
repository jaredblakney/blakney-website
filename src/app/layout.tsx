import type { Metadata } from "next";
import { Alegreya_Sans, Poppins, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const alegreyaSans = Alegreya_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-body",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "blākney — A Brand Strategy Practice",
  description:
    "blākney helps founders and organizations uncover their Soulprint and translate it into Brand DNA that drives differentiation, market resonance, and sustainable growth.",
  openGraph: {
    title: "blākney — A Brand Strategy Practice",
    description:
      "We uncover what makes brands inevitable.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "blākney — A Brand Strategy Practice",
    description: "We uncover what makes brands inevitable.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${alegreyaSans.variable} ${poppins.variable} ${cormorant.variable}`}>
      <body>
        <div className="grain-overlay" aria-hidden="true" />
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
