import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Twin Birds Beauty Parlour | Bridal Makeup & Mehendi in Neyveli",

  description:
    "Twin Birds Beauty Parlour in Neyveli offers Bridal Makeup, Mehendi, Hair Styling, Facial, Beauty Services and Wedding Makeovers.",

    


  keywords: [
    "Twin Birds Beauty Parlour",
    "Beauty Parlour Neyveli",
    "Bridal Makeup Neyveli",
    "Mehendi Artist Neyveli",
    "Hair Styling Neyveli",
    "Wedding Makeup Neyveli",
    "Beauty Salon Neyveli",
  ],

  authors: [
    {
      name: "Twin Birds Beauty Parlour",
    },
  ],

  openGraph: {
  title: "Twin Birds Beauty Parlour",
  description:
    "Premium Bridal Makeup, Mehendi and Hair Styling in Neyveli.",
  images: ["/images/bridal1.jpg"],
},
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
