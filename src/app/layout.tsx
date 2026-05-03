import type { Metadata } from "next";
import { Inter } from "next/font/google";
import Navbar from "@/components/layout/Navbar";
import { ToastContainer } from "@/components/ui/Toast";
import { SecurityBanner } from "@/components/ui/SecurityBanner";
import { SessionHandler } from "@/components/auth/SessionHandler";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bid Secure | Real-Time Auction Platform",
  description: "A modern, secure real-time auction platform simulation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`} suppressHydrationWarning>
      <body className="min-h-full flex flex-col bg-background text-foreground transition-colors duration-300" suppressHydrationWarning>
        <SecurityBanner />
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <SessionHandler />
        <ToastContainer />
      </body>
    </html>
  );
}
