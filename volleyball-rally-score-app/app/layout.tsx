import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { ScoreBoardProvider } from "./components/ScoreBoardContext";

const notoSansJp = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  weight: ["100", "200", "400"]
});

export const metadata: Metadata = {
  title: "VB Scoring",
  description: "A rally sports score tracker by Wes T.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${notoSansJp.className} h-full antialiased touch-y-none`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col">
        <ScoreBoardProvider>
          {children}
        </ScoreBoardProvider>
      </body>
    </html>
  );
}
