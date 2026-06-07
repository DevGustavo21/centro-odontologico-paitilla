import type { Metadata } from "next";
import { Inter, Montserrat } from "next/font/google";
import "./globals.css";
import { FloatingWhatsApp } from "@/components/site";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Centro Odontológico Paitilla | Especialistas en Panamá",
  description:
    "Odontología moderna con los mejores especialistas en Panamá. Ortodoncia, implantes, diseño de sonrisa y más. Agenda tu cita en Paitilla.",
  keywords: [
    "dentista Panamá",
    "odontología Paitilla",
    "ortodoncia Panamá",
    "implantes dentales",
    "diseño de sonrisa",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es-PA" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="bg-cream font-sans text-ink antialiased">
        {children}
        <FloatingWhatsApp />
      </body>
    </html>
  );
}
