import type { Metadata } from "next";
import { Barlow_Condensed, Inter } from "next/font/google";
import "./globals.css";

const barlow = Barlow_Condensed({
  weight: ["400", "600", "700", "800"],
  subsets: ["latin"],
  variable: "--font-barlow",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "HYDROVEX Industrial | Plomería e Instalaciones Industriales",
  description:
    "Diseño, instalación y mantenimiento de sistemas hidráulicos, sanitarios y de vapor para proyectos industriales y comerciales. +18 años de experiencia.",
  keywords: [
    "plomería industrial",
    "instalaciones hidráulicas",
    "sistemas sanitarios",
    "plomería comercial",
    "Puebla",
    "México",
  ],
  openGraph: {
    title: "HYDROVEX Industrial",
    description: "Sistemas hidráulicos que no fallan.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es" className={`${barlow.variable} ${inter.variable}`}>
      <body>{children}</body>
    </html>
  );
}
