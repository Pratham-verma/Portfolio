import type { Metadata, Viewport } from "next";
import { Instrument_Sans, Caveat, JetBrains_Mono, Fraunces } from "next/font/google";
import "./globals.css";
import { profile } from "@/lib/data";
import ThemeScript from "@/components/ThemeScript";

const sans = Instrument_Sans({ subsets: ["latin"], variable: "--font-sans", display: "swap" });
const hand = Caveat({ subsets: ["latin"], variable: "--font-hand", display: "swap" });
const mono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });
const serif = Fraunces({ subsets: ["latin"], variable: "--font-serif", style: ["normal", "italic"], display: "swap" });

const siteTitle = "Pratham V · CyberSecurity Expert";

export const metadata: Metadata = {
  title: siteTitle,
  description: profile.bio,
  openGraph: {
    title: siteTitle,
    description: profile.tagline,
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0f12" },
  ],
};

// Runs before paint: saved theme (no flash), and every refresh starts at the top of the home page.
const themeScript = `document.documentElement.classList.add('js');try{if('scrollRestoration' in history)history.scrollRestoration='manual';if(location.hash)history.replaceState(null,'',location.pathname+location.search);scrollTo(0,0);addEventListener('load',function(){scrollTo(0,0)})}catch(e){}try{var t=localStorage.getItem('theme');if(!t)t='light';document.documentElement.dataset.theme=t;if(sessionStorage.getItem('booted'))document.documentElement.dataset.booted='1'}catch(e){document.documentElement.dataset.theme='light'}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning className={`${sans.variable} ${hand.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <ThemeScript code={themeScript} />
      </head>
      <body>{children}</body>
    </html>
  );
}
