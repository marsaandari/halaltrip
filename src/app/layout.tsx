import type { Metadata } from "next";
import { Playfair_Display } from "next/font/google";

import { RestaurantGrid } from "@/components/restaurant-grid";

import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

export const metadata: Metadata = {
  title: "HalalTrip — Halal Restaurant Finder",
  description:
    "Discover and book halal-certified restaurants for your next trip.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} font-serif antialiased`}>
        {children}
      </body>
    </html>
  );
}
