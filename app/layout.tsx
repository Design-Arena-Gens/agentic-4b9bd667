import type { Metadata } from "next";
import "./globals.css";
import { Nunito, Luckiest_Guy } from "next/font/google";

const bodyFont = Nunito({ subsets: ["latin"], variable: "--font-body" });
const displayFont = Luckiest_Guy({ weight: "400", subsets: ["latin"], variable: "--font-display" });

export const metadata: Metadata = {
  title: "Fraggle Rock Posters ? Vibrant Generative Gallery",
  description: "A graphically stunning, interactive gallery of generative Fraggle Rock posters.",
  metadataBase: new URL("https://agentic-4b9bd667.vercel.app"),
  themeColor: "#0b0f1a",
  openGraph: {
    title: "Fraggle Rock Posters",
    description: "Interactive, downloadable generative posters inspired by Fraggle Rock",
    type: "website",
    url: "/",
  },
  icons: [{ rel: "icon", url: "/favicon.ico" }],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${bodyFont.variable} ${displayFont.variable}`}>
      <body className="min-h-screen antialiased selection:bg-yellow-300/30 selection:text-yellow-100">
        {children}
      </body>
    </html>
  );
}
