import "./globals.css";
import type { Metadata } from "next";
import { Inter_Tight } from "next/font/google";

import Navbar from "@/components/Navbar";

const interTight = Inter_Tight({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ESPRA",
  description:
    "Welcome to Espra Cafe - where every cup is brewed with heart and served with soul. Discover our specialty coffee, homemade cakes, and delicious meals in a warm, inviting atmosphere.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth transition">
      <body className={`${interTight.className} antialiased`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
