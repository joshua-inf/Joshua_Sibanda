import type { Metadata } from "next";
import Header from "../components/Header.y2k";
import ClientLayout from "./ClientLayout";
import "../index.y2k.css";

export const metadata: Metadata = {
  title: "Joshua Sibanda | Portfolio v4.0",
  description: "Explore the professional portfolio, projects, and insights of Joshua Sibanda.",
  icons: {
    icon: "/joshuaIcon.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var theme = localStorage.getItem('theme') || 'dark';
                  if (theme === 'dark') {
                    document.documentElement.classList.add('dark');
                  } else {
                    document.documentElement.classList.remove('dark');
                  }
                } catch (e) {}
              })();
            `,
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Silkscreen:wght@400;700&family=Comic+Sans+MS:wght@400;700&family=Verdana:wght@400;700&family=Courier+New:wght@400;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-y2k-bg text-y2k-text font-y2k antialiased flex flex-col min-h-screen relative">
        <div className="bg-polka opacity-5 fixed inset-0" aria-hidden="true" />
        <div className="bg-stripes opacity-3 fixed inset-0" aria-hidden="true" />
        <ClientLayout>
          <Header />
          <main className="flex-grow relative z-10">{children}</main>
          <footer className="bg-y2k-bgSecondary border-t-4 border-y2k-border py-8 transition-colors duration-300 relative z-10">
            <div className="container text-center">
              <p className="text-y2k-textDim font-mono text-sm">
                &copy; {new Date().getFullYear()} Joshua Sibanda. All rights reserved.
                <br />
                <span className="text-y2k-pink">// PORTFOLIO v4.0 // Y2K EDITION //</span>
              </p>
            </div>
          </footer>
        </ClientLayout>
      </body>
    </html>
  );
}