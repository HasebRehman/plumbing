import type { Metadata, Viewport } from "next";
import { outfit } from "@/lib/fonts";
import "./globals.css";
import SmoothScrollProvider from "@/components/SmoothScrollProvider";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = {
  title: "Soto Plumbing LLC | Licensed & Insured Plumbers North Carolina",
  description:
    "Official Soto Plumbing LLC website. Premier residential & commercial plumbing in North Carolina. Hablamos Español! Emergency service, leaks, water heaters, and fixture installation.",
  icons: {
    icon: "/img/logo.png",
    shortcut: "/img/logo.png",
    apple: "/img/logo.png",
  },
  keywords: [
    "Soto Plumbing",
    "Plumber North Carolina",
    "Licensed Plumber Charlotte NC",
    "Spanish Speaking Plumber",
    "Emergency Plumbing NC",
    "Water Heater Installation",
    "Fixture Repair",
  ],
  authors: [{ name: "Soto Plumbing LLC" }],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning lang="en" className={`${outfit.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `(function(){var t;try{t=localStorage.getItem('soto-theme')}catch(e){}document.documentElement.classList.toggle('dark',t==='dark'||(t!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches))})();` }} />
      </head>
      <body className="bg-[#F8FAFC] dark:bg-[#0B1120] text-slate-900 dark:text-slate-100 font-sans antialiased selection:bg-[#FF6B00] selection:text-white">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
