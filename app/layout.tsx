// Root layout wires fonts, global theme behavior, navigation, and footer.
import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import type { ReactNode } from "react";

import { Footer } from "@/components/layout/footer";
import { Navbar } from "@/components/layout/navbar";
import { ThemeProvider } from "@/components/layout/theme-provider";
import { ThemeScript } from "@/components/ui/theme-script";

import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Youssef Nader | Frontend Developer",
  description:
    "Premium frontend developer portfolio built with Next.js, TypeScript, Tailwind CSS, and reusable App Router architecture.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${manrope.variable}`}>
        <ThemeScript />
        <ThemeProvider>
          {/* Shared chrome is rendered once and reused across the whole application. */}
          <div className="relative min-h-screen">
            <div className="pointer-events-none absolute inset-0 -z-10 bg-accent-radial" />
            <Navbar />
            <main>{children}</main>
            <Footer />
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
