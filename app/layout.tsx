import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FrameAI — Create Stunning Videos with AI",
  description:
    "Transform your ideas into professional videos in minutes. AI-powered script-to-video, auto-editing, voiceover, and one-click export.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${poppins.variable} h-full`}>
      <body className="min-h-full font-[family-name:var(--font-poppins)] antialiased">
        {children}
      </body>
    </html>
  );
}
