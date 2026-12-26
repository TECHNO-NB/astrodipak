// @ts-nocheck
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Astro Dipak",
  description: "Astro Dipak is a trusted astrology and spiritual guidance platform dedicated to helping individuals understand their lives, discover opportunities, and make informed decisions. Through traditional astrological knowledge and personalized consultations, Astro Dipak provides guidance on love, marriage, career, business, finance, and personal growth. Discover insights about your past, present, and future with personalized astrological consultations and spiritual guidance.",
  icons:{
    icon:'/logo.jpeg'
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased max-w-screen overflow-hidden`}
      >
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
