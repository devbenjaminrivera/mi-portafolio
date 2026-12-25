import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    template: "%s — KimTech",
    default: "KimTech — Desarrollo Web a Medida",
  },
  description:
    "Landing pages y sitios corporativos para empresas, desde $119.990 + IVA, con hosting y dominio por 1 año. Concepción y Chillán, Chile.",
  icons: {
    icon: "/favicon-v2.png",
    apple: "/favicon-v2.png",
  },
};


export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} scroll-smooth`}
    >
      <body>
        <Navbar />
        <div className="page-wrapper">
          {children}
        </div>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
