import type { Metadata, Viewport } from "next";
import {
  Cormorant_Garamond,
  JetBrains_Mono,
  Plus_Jakarta_Sans,
} from "next/font/google";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { BonfirePreloaderProvider } from "@/components/souls/BonfirePreloader";
import { Navbar } from "@/components/layout/Navbar";
import { PageTransitionShell } from "@/components/layout/PageTransitionShell";
import { Footer } from "@/components/layout/Footer";
import { siteUrl } from "@/lib/metadata";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant-garamond",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Jonrelle Gabrinao — Portfolio",
};

export const viewport: Viewport = {
  themeColor: "#0B0E14",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      data-scroll-behavior="smooth"
      suppressHydrationWarning
      lang="en"
      className={`dark ${cormorantGaramond.variable} ${plusJakartaSans.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        {/* Decide before the first paint. Storage may be unavailable in private tabs. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){
          var root=document.documentElement;
          if(location.pathname!=="/" || location.hash || location.search ||
            matchMedia("(prefers-reduced-motion: reduce)").matches ||
            performance.getEntriesByType("navigation")[0]?.type!=="navigate") return;
          try {
            if(sessionStorage.getItem("jg-bonfire-seen")) return;
            sessionStorage.setItem("jg-bonfire-seen","1");
          } catch { return }
          root.dataset.kindling=String(performance.now());
          setTimeout(function(){if(root.dataset.kindling!=="replay" && !document.querySelector("[inert]")) delete root.dataset.kindling},3600);
        })()`,
          }}
        />
      </head>
      <body className="flex min-h-screen flex-col overflow-x-clip bg-obsidian font-sans text-bone antialiased">
        <MotionProvider>
          <BonfirePreloaderProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-obsidian focus:p-3"
            >
              Skip to content
            </a>
            <Navbar />
            <PageTransitionShell>{children}</PageTransitionShell>
            <Footer />
          </BonfirePreloaderProvider>
        </MotionProvider>
      </body>
    </html>
  );
}
