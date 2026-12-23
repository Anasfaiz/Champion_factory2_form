import type { Metadata } from "next";
import { Inter, Saira } from "next/font/google";
import { DitherHover } from "@/components/layout/dither-hover";
import { event } from "@/config/event";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const saira = Saira({ subsets: ["latin"], axes: ["wdth"], variable: "--font-saira" });

export const metadata: Metadata = {
  title: `Player Registration Form | ${event.name} ${event.edition}`,
  description: `${event.description}. ${event.venue}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${saira.variable}`}>
      <body>
        <DitherHover />
        {children}
      </body>
    </html>
  );
}
