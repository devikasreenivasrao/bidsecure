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
        <script dangerouslySetInnerHTML={{ __html: `
          (function() {
            function showError(msg, bg) {
              var errorDiv = document.createElement('div');
              errorDiv.style.position = 'fixed';
              errorDiv.style.bottom = '10px';
              errorDiv.style.left = '10px';
              errorDiv.style.background = bg || 'red';
              errorDiv.style.color = 'white';
              errorDiv.style.padding = '15px';
              errorDiv.style.borderRadius = '5px';
              errorDiv.style.zIndex = '999999';
              errorDiv.style.fontSize = '14px';
              errorDiv.style.maxWidth = '90%';
              errorDiv.style.boxShadow = '0 4px 6px rgba(0,0,0,0.1)';
              errorDiv.innerText = msg;
              document.body.appendChild(errorDiv);
            }
            window.addEventListener('error', function(event) {
              showError('CLIENT ERROR: ' + event.message + ' (' + event.filename + ':' + event.lineno + ')', 'red');
            });
            window.addEventListener('unhandledrejection', function(event) {
              showError('UNHANDLED REJECTION: ' + (event.reason ? (event.reason.message || event.reason) : 'Unknown'), 'orange');
            });
          })();
        `}} />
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
