import { Cherry_Bomb_One, JetBrains_Mono, Geist } from "next/font/google";

const cherryBomb = Cherry_Bomb_One({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-cherry-bomb",
});

const jetBrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
});

import "./globals.css";
import Link from "next/link";
import { cn } from "@/lib/utils";

const geist = Geist({subsets:['latin'],variable:'--font-sans'});


export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={cn(cherryBomb.variable, jetBrainsMono.variable, "font-sans", geist.variable)}
    >
      <body>
        <header className="bg-primary text-white px-10 py-[22px] shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
          <h1 className="max-w-[1000px] mx-auto text-2xl font-normal [text-shadow:3px_3px_5px_#26352f] tracking-[3px] font-[family-name:var(--font-cherry-bomb)]">
            <Link href="/">Code Snippet Library</Link>
          </h1>
        </header>
        {children}
      </body>
    </html>
  );
}
