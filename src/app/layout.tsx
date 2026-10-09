import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, Tiro_Devanagari_Hindi } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({ variable: "--font-fraunces", subsets: ["latin"], style: ["normal", "italic"], axes: ["opsz", "SOFT"] });
const jakarta = Plus_Jakarta_Sans({ variable: "--font-jakarta", subsets: ["latin"] });
const tiro = Tiro_Devanagari_Hindi({ variable: "--font-tiro", subsets: ["devanagari"], weight: "400" });

export const metadata: Metadata = {
  title: { default: "Sabhaa · Your marketing council, in session", template: "%s · Sabhaa" },
  description: "Sabhaa is a council of twelve AI agents that plans, writes, designs, checks and schedules your social media, in your brand and your language.",
  applicationName: "Sabhaa",
};
export const viewport: Viewport = { themeColor: "#f7f1e5", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${fraunces.variable} ${jakarta.variable} ${tiro.variable} antialiased`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}
