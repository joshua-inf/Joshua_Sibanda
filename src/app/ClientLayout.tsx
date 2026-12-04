"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Loader from "../components/Loader.v1";
import Header from "../components/Header";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isAlternateVersion =
    pathname?.startsWith("/v2") ||
    pathname?.startsWith("/v3") ||
    pathname?.startsWith("/v4");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hasLoaded = sessionStorage.getItem("site-loaded");
    if (hasLoaded) {
      setTimeout(() => setLoading(false), 0);
    } else {
      const timer = setTimeout(() => {
        setLoading(false);
        sessionStorage.setItem("site-loaded", "true");
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, []);

  if (loading && !isAlternateVersion) {
    return <Loader duration={2000} />;
  }

  if (isAlternateVersion) {
    return <>{children}</>;
  }

  return (
    <>
      <Header />
      <main className="flex-grow">{children}</main>
      <footer className="bg-stone-100 dark:bg-stone-900 border-t border-stone-200 dark:border-stone-800 py-8 transition-colors duration-300">
        <div className="container text-center">
          <p className="text-ink-500 dark:text-ink-200 font-body text-sm">
            &copy; {new Date().getFullYear()} Joshua Sibanda. All rights reserved.
          </p>
        </div>
      </footer>
    </>
  );
}
