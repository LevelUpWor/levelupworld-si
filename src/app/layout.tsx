import type { Metadata } from "next";
import Link from "next/link";
import { SITE_ORIGIN } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: { default: "LevelUpWorld | Level Up World LLC", template: "%s | LevelUpWorld" },
  description:
    "Level Up World LLC builds a deterministic, fail-closed verification layer for autonomous AI agents, with allowed, held-for-review, or blocked outcomes and replayable receipts.",
  openGraph: {
    title: "LevelUpWorld | Level Up World LLC",
    description: "A deterministic, fail-closed verification layer for autonomous AI agents.",
    url: SITE_ORIGIN,
    siteName: "LevelUpWorld",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "LevelUpWorld | Level Up World LLC",
    description: "A deterministic, fail-closed verification layer for autonomous AI agents.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip" href="#main">
          Skip to content
        </a>
        <nav className="top" aria-label="Main">
          <Link className="brand" href="/">
            LevelUp<span>World</span>
          </Link>
          <div>
            <Link className="l" href="/projects">
              Work
            </Link>
            <Link className="l" href="/about">
              About
            </Link>
          </div>
        </nav>
        <main id="main">{children}</main>
        <footer>
          <p>
            &copy; 2026 Level Up World LLC, Vancouver, WA. All rights reserved.
          </p>
          <p>
            <a href="https://github.com/LevelUpWorldHub" target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <a
              href="https://www.youtube.com/@LevelUpWorld-e2p"
              target="_blank"
              rel="noopener noreferrer"
            >
              YouTube
            </a>
          </p>
        </footer>
      </body>
    </html>
  );
}
