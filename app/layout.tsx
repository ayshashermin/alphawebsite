import type React from "react";
import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { FloatingNavbar } from "@/components/floating-navbar";
import { SiteFooter } from "@/components/site-footer";
import { ScrollToTopButton } from "@/components/scroll-to-top-button";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SN Tech Business Solutions",
  description: "Innovative IT solutions for your business",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/sn-tech-logo.png", type: "image/png" },
    ],
    apple: "/sn-tech-logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <FloatingNavbar />
          <main>{children}</main>
          <SiteFooter />
          <ScrollToTopButton />
        </ThemeProvider>
      </body>
    </html>
  );
}
