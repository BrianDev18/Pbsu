import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { Toaster } from "@/components/Toaster";

const themeScript = `(function(){try{var t=localStorage.getItem('pbsu-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d)document.documentElement.classList.add('dark');}catch(e){}})();`;

export const metadata: Metadata = {
  title: {
    default: "Bondis AR — Proton Bus Simulator Urbano",
    template: "%s | Bondis AR",
  },
  description:
    "Catálogo de bondis argentinos para Proton Bus Simulator Urbano (PBSU): vista previa, ficha técnica, dueño, empresa y descarga del pack con estructura real para Android y PC.",
  keywords: [
    "bondis",
    "colectivos",
    "Argentina",
    "Proton Bus Simulator Urbano",
    "PBSU",
    "mods",
    "Android",
    "PC",
    "descarga",
  ],
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#070b14" },
  ],
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        <Header />
        <main className="mx-auto w-full max-w-6xl px-4 pb-28 pt-4 md:pb-16">
          {children}
        </main>
        <BottomNav />
        <Toaster />
      </body>
    </html>
  );
}
