import type { Metadata } from "next";
import { Geist, JetBrains_Mono, Unbounded } from "next/font/google";
import { profile } from "@/data/profile";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CommandPalette } from "@/components/interactive/CommandPalette";
import { BlueprintOverlay } from "@/components/layout/BlueprintOverlay";
import { YewuCompanion } from "@/components/interactive/YewuCompanion";
import { StudioCursor } from "@/components/interactive/StudioCursor";
import { BossAtmosphere } from "@/components/interactive/BossAtmosphere";
import { DragonShadowPass } from "@/components/interactive/DragonShadowPass";
import "./globals.css";

const unbounded = Unbounded({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  variable: "--font-unbounded",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: profile.siteTitle,
    template: `%s · ${profile.brand}`,
  },
  description: profile.siteDescription,
  metadataBase: new URL(`https://${profile.domain}`),
  openGraph: {
    title: profile.siteTitle,
    description: profile.siteDescription,
    url: `https://${profile.domain}`,
    siteName: profile.brand,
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
      className={`${unbounded.variable} ${geist.variable} ${jetbrainsMono.variable}`}
    >
      <body>
        <ThemeProvider>
          <BossAtmosphere />
          <DragonShadowPass />
          <Navbar />
          <main id="main-content" className="relative z-10 pt-16">
            {children}
          </main>
          <Footer />
          <YewuCompanion />
          <StudioCursor />
          <CommandPalette />
          <BlueprintOverlay />
        </ThemeProvider>
      </body>
    </html>
  );
}
