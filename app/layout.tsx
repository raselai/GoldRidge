import type { Metadata } from "next";
import { Cinzel, Outfit } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["700", "900"],
  variable: "--font-cinzel",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "GOLDRIDGE - Gold and Silver Testing Laboratory LLC",
  description: "Certified Fire Assay Gold Testing (ISO 11426 Standard). Delivering precise, reliable, trusted, and internationally recognized gold purity results.",
  keywords: ["gold testing", "silver testing", "fire assay", "ISO 11426", "laboratory", "purity testing"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cinzel.variable} ${outfit.variable}`}>
      <body className="font-outfit bg-pure-black overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}
