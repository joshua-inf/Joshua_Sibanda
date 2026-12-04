import type { Metadata } from "next";
import Header from "../../components/Header.synthwave";
import ClientLayout from "../ClientLayout";
import "../../index.synthwave.css";

export const metadata: Metadata = {
  title: "Joshua Sibanda | Portfolio v3.0",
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
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@400;500;600;700;800;900&family=Rajdhani:wght@300;400;500;600;700&family=Space+Mono:wght@300;400;500;600;700&family=JetBrains+Mono:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className="bg-synth-bg text-synth-text font-mono antialiased flex flex-col min-h-screen relative">
        <div className="scanlines-overlay" aria-hidden="true" />
        <div className="grid-bg" aria-hidden="true" />
        <div className="grid-bg-pink" aria-hidden="true" style={{ opacity: 0.02 }} />
        <ClientLayout>
          <Header />
          <main className="flex-grow relative z-10">{children}</main>
          <footer className="bg-synth-bgSecondary border-t border-synth-border py-8 transition-colors duration-300 relative z-10">
            <div className="container text-center">
              <p className="text-synth-textDim font-mono text-sm">
                &copy; {new Date().getFullYear()} Joshua Sibanda. All rights reserved.
                <br />
                <span className="text-synth-neonPink">// PORTFOLIO v3.0 // SYNTHWAVE EDITION //</span>
              </p>
            </div>
          </footer>
        </ClientLayout>
      </body>
    </html>
  );
}