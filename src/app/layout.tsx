import "./globals.css";
import "@/styles/tokens.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import PageTransition from "@/components/layout/PageTransition";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rahul.dev",
  description: "I design calm, scalable systems — with just enough intelligence.",
  metadataBase: new URL("https://rahul.dev")
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
