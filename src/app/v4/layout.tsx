import type { Metadata } from "next";
import Header from "../../components/Header.y2k";
import "../../index.y2k.css";

export const metadata: Metadata = {
  title: "Joshua Sibanda | Portfolio v4.0 — Y2K Edition",
  description: "Explore the professional portfolio, projects, and insights of Joshua Sibanda.",
  icons: {
    icon: "/joshuaIcon.png",
  },
};

export default function V4Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="theme-y2k bg-y2k-bg text-y2k-text font-y2k antialiased flex flex-col min-h-screen relative overflow-x-clip">
      <div className="bg-polka opacity-10 fixed inset-0 pointer-events-none z-0" aria-hidden="true" />
      <div className="bg-stripes opacity-[0.04] fixed inset-0 pointer-events-none z-0" aria-hidden="true" />

      <Header />

      <main className="flex-grow relative z-10 pt-24">{children}</main>

      <footer className="bg-y2k-bgSecondary border-t-4 border-y2k-border py-10 relative z-10">
        <div className="container text-center space-y-4">
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px] font-pixel">
            <span className="px-3 py-1 bg-y2k-bgCard border-2 border-y2k-border text-y2k-text shadow-y2k-sm">
              ★ BEST VIEWED IN 1024×768 ★
            </span>
            <span className="px-3 py-1 bg-y2k-text text-y2k-limeBright border-2 border-y2k-pinkDark shadow-y2k-sm">
              VISITORS: 001337
            </span>
            <span className="px-3 py-1 bg-y2k-pink text-white border-2 border-y2k-pinkDark shadow-y2k-sm">
              MADE WITH ♥ IN 2000
            </span>
          </div>
          <p className="text-y2k-textMuted font-mono text-sm">
            &copy; {new Date().getFullYear()} Joshua Sibanda. All rights reserved.
            <br />
            <span className="text-y2k-pinkDark font-bold">
              // PORTFOLIO v4.0 // Y2K EDITION //
            </span>
          </p>
        </div>
      </footer>
    </div>
  );
}