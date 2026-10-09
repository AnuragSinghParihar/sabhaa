import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Mukta, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ variable: "--font-bricolage", subsets: ["latin"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const mukta = Mukta({ variable: "--font-mukta", subsets: ["devanagari", "latin"], weight: ["500", "700"] });

export const metadata: Metadata = {
  title: { default: "Sabhaa · Your marketing council, always in session", template: "%s · Sabhaa" },
  description: "Sabhaa is a council of AI agents that plans, writes, designs, checks and schedules your social media, in your brand and your language.",
  applicationName: "Sabhaa",
};
export const viewport: Viewport = { themeColor: "#0c0a1a", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${bricolage.variable} ${jakarta.variable} ${mukta.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
