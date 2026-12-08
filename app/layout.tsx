import { Cherry_Bomb_One, JetBrains_Mono } from "next/font/google";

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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cherryBomb.variable} ${jetBrainsMono.variable}`}
    >
      <body>
        <header>
          <h1>
            <Link href="/">Code Snippet Library</Link>
          </h1>
        </header>
        {children}
      </body>
    </html>
  );
}
