import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

/* Self-hosted (SIL Open Font License, via Fontsource) */
const gloock = localFont({
  variable: "--font-gloock",
  src: "../fonts/gloock-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
});

const schibsted = localFont({
  variable: "--font-schibsted",
  src: [
    { path: "../fonts/schibsted-grotesk-latin-400-normal.woff2", weight: "400" },
    { path: "../fonts/schibsted-grotesk-latin-500-normal.woff2", weight: "500" },
  ],
  display: "swap",
});

const pen = localFont({
  variable: "--font-pen",
  src: "../fonts/nanum-pen-script-latin-400-normal.woff2",
  weight: "400",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Koh Kong — Where the Ocean Meets the Wild",
  description:
    "A cinematic scroll along the coast of Koh Kong, Cambodia: islands, rivers, mangroves and rainforest.",
};

export const viewport: Viewport = {
  themeColor: "#071F2B",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${gloock.variable} ${schibsted.variable} ${pen.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            // ?still renders the page as if reduced motion were requested (used for full-page review captures)
            __html:
              "document.documentElement.classList.add('js');if(/[?&]still\\b/.test(location.search)){var m=window.matchMedia.bind(window);window.matchMedia=function(q){if(/prefers-reduced-motion/.test(q)){var n=function(){};var rest=m(q.replace(/[(]prefers-reduced-motion:[^)]*[)]/g,'all'));return{matches:/: *reduce/.test(q)&&rest.matches,media:q,onchange:null,addEventListener:n,removeEventListener:n,addListener:n,removeListener:n,dispatchEvent:function(){return false}};}return m(q);};document.documentElement.classList.add('still');}",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
