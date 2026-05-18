import type { Metadata } from "next";
import { Shippori_Mincho, Outfit, DM_Serif_Display } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const shippori = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["400", "600"],
  variable: "--font-shippori",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-outfit",
  display: "swap",
});

const dmSerif = DM_Serif_Display({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-dm-serif",
  display: "swap",
});

export const metadata: Metadata = {
  title: "MYŌGI — Restaurant Asiatique | Marrakech",
  description:
    "Une immersion au cœur de l'Asie. Sushis, Ramen, Thai, Show Cooking. Ouvert tous les jours 12h–02h au cœur de Marrakech. Réservation recommandée.",
  keywords: "restaurant asiatique, marrakech, sushi, ramen, thai, show cooking, japonais",
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title: "MYŌGI — Restaurant Asiatique | Marrakech",
    description: "Une immersion au cœur de l'Asie. Sushis, Ramen, Thai, Show Cooking.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${shippori.variable} ${outfit.variable} ${dmSerif.variable}`}>
      <body className="font-body antialiased bg-void text-cream min-h-screen">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
