import type { Metadata } from "next";
import { Instrument_Serif, Hanken_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";

const displaySerif = Instrument_Serif({
  variable: "--font-display",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
});

const bodySans = Hanken_Grotesk({
  variable: "--font-body",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const dataMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Martinez's Auto Repair | Indio & Coachella Valley A/C and Auto Specialists",
  description:
    "Indio's trusted full-service auto and A/C repair shop. 4.8 stars across 160+ reviews. Foreign and domestic cars, trucks and motorhomes — fair prices, often half the dealership, with same-day service.",
  openGraph: {
    title: "Martinez's Auto Repair | Indio, CA",
    description:
      "Coachella Valley's go-to shop for honest auto and air conditioning repair. Same-day service, half the dealer price, and we show you exactly what's wrong.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${displaySerif.variable} ${bodySans.variable} ${dataMono.variable} antialiased`}
    >
      <body className="min-h-[100dvh] flex flex-col">{children}</body>
    </html>
  );
}
