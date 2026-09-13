import type { Metadata } from "next";
import Header from "../components/Header";
import ClientLayout from "./ClientLayout";
import "../index.css";

export const metadata: Metadata = {
  title: "Joshua Sibanda | Portfolio",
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
      </head>
      <body className="bg-stone-50 text-ink-900 dark:bg-stone-950 dark:text-stone-100 font-body font-light antialiased flex flex-col min-h-screen transition-colors duration-300">
        <ClientLayout>
          <Header />
          <main className="flex-grow">{children}</main>
          <footer className="bg-stone-100 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 py-8 transition-colors duration-300">
            <div className="container text-center">
              <p className="text-ink-200 dark:text-stone-500 font-body text-sm">
                &copy; {new Date().getFullYear()} Joshua Sibanda. All rights reserved.
              </p>
            </div>
          </footer>
        </ClientLayout>
      </body>
    </html>
  );
}