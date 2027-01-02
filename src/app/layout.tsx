import type { Metadata } from "next";
import { Space_Grotesk, Fraunces } from "next/font/google";
import "./globals.css";
import { BUSINESS_PHONE } from "./contact";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://playfulmachine.com/"),
  alternates: { canonical: "/" },
  verification: { google: "Pbiv0WZXXnSvIRHxlodkXoGYJ4c4f_BHNBLxnL7Ceio" },
  title: "Playful Machine — Independent Product Studio",
  description:
    "Playful Machine is an independent product studio building thoughtful products for real life, from journaling and reminders to food, healthcare, community decisions, and art.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col"><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Organization", "@id": "https://playfulmachine.com/#organization", name: "Playful Machine Inc.", url: "https://playfulmachine.com/", telephone: BUSINESS_PHONE, founder: { "@type": "Person", "@id": "https://buildwithbuckley.com/#person", name: "William Reed Buckley Mower", url: "https://buildwithbuckley.com/" } }) }} />{children}</body>
    </html>
  );
}
