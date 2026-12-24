import type { ReactNode } from "react";
import { Geist, Geist_Mono } from "next/font/google";

import "@/app/globals.css";
import SoftAurora from "@/components/backgrounds/SoftAurora";
import { ThemeProvider } from "@/components/theme-provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

/** Shared <html>/<body> shell. Each route group renders it from its own root layout. */
export function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div
            aria-hidden="true"
            className="pointer-events-none fixed inset-0 z-100 opacity-60"
          >
            <SoftAurora />
          </div>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
