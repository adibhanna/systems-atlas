import type { Metadata } from "next";
import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import { Footer, Header } from "@/components/header";
import { topicCards } from "@/lib/catalog";
import "./globals.css";
import "./reader.css";
import "./collections.css";
import "./course.css";

export const metadata: Metadata = {
  title: {
    default: "Systems Atlas — An illustrated engineering field guide",
    template: "%s · Systems Atlas",
  },
  description:
    "An illustrated field guide to system design, AI engineering, agents, design patterns, distributed systems, security, reliability and computing fundamentals.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header
          lessons={topicCards.map(({ slug, title, track }) => ({
            slug,
            title,
            track,
          }))}
        />
        <main id="main">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
