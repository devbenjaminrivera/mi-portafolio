import type { Metadata } from "next";
import { Onest } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { SITE_URL } from "@/data/site";
import { MAINTENANCE } from "@/lib/maintenance";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    template: "%s | KimTech",
    default: "Desarrollo web en Concepción y Chillán | KimTech",
  },
  description:
    "Landing pages y sitios corporativos desde $119.990 + IVA, tiendas online y software a medida para empresas. Concepción y Chillán, Chile.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      data-scroll-behavior="smooth"
      className={`${onest.variable} scroll-smooth`}
    >
      <body>
        {MAINTENANCE ? (
          children
        ) : (
          <>
            <Navbar />
            <div className="page-wrapper">
              {children}
            </div>
            <Footer />
            <WhatsAppFloat />
            <ScrollReveal />
          </>
        )}
      </body>
    </html>
  );
}
