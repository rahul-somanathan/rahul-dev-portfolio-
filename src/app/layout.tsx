import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { site } from "@/lib/site";
import PaletteProvider from "@/features/palette/PaletteProvider";
import CommandPaletteMount from "@/features/palette/CommandPaletteMount";
import RouteTransitionOverlay from "@/features/transition/RouteTransitionOverlay";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: site.name,
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: {
    title: site.name,
    description: site.description,
    type: "website",
    url: site.url,
  },
  twitter: {
    card: "summary_large_image",
    title: site.name,
    description: site.description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={inter.className}>
        <PaletteProvider>
          <RouteTransitionOverlay />
          <Navbar />
          <div id="content" className="min-h-[calc(100vh-8rem)]">
            {children}
          </div>
          <Footer />
          <CommandPaletteMount />
        </PaletteProvider>
      </body>
    </html>
  );
}
