import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ODDLY — A little strange. A little unexpected.",
    template: "%s | ODDLY",
  },
  description:
    "A collection of unexpected digital experiences, curious experiments, and things you didn't know you needed.",
  keywords: ["interactive", "experiments", "personality quiz", "random discoveries", "digital art"],
  openGraph: {
    type: "website",
    siteName: "ODDLY",
    title: "ODDLY — A little strange. A little unexpected.",
    description:
      "A collection of unexpected digital experiences, curious experiments, and things you didn't know you needed.",
  },
  twitter: {
    card: "summary_large_image",
    title: "ODDLY — A little strange. A little unexpected.",
    description:
      "A collection of unexpected digital experiences, curious experiments, and things you didn't know you needed.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col" style={{ backgroundColor: '#F8F8F6' }}>
        <Navbar />
        <main className="flex-1 pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
