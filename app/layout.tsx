import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Nav from "@/components/Nav";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Karam Judeh — Product Manager & Project Manager",
  description:
    "Product Manager and Project Manager with a Biomedical Engineering background. 4+ years delivering enterprise digital platforms, IoT systems, and AI transformation programs for Fortune 500 companies and GCC government clients.",
  keywords: [
    "Product Manager",
    "Project Manager",
    "IoT",
    "AI Strategy",
    "GCC",
    "Digital Transformation",
  ],
  authors: [{ name: "Karam Judeh" }],
  openGraph: {
    title: "Karam Judeh — Product Manager & Project Manager",
    description:
      "Delivering enterprise digital platforms, IoT systems, and AI transformation programs for Fortune 500 companies and GCC government clients.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="antialiased">
        <Nav />
        {children}
      </body>
    </html>
  );
}
