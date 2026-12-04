"use client";

import React, { useState } from "react";
import Link from "next/link";
import VersionSwitcher from "./VersionSwitcher";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "WORK", href: "/v3#projects" },
    { label: "SKILLS", href: "/v3#skills" },
    { label: "WRITING", href: "/v3#blog-section" },
    { label: "CONTACT", href: "/v3#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-synth-bg/95 backdrop-blur-md z-50">
      <nav className="container flex justify-between items-center py-3 relative z-10">
        <Link href="/v3#home" className="logo flex items-center gap-2.5 relative z-10 min-w-0">
          <div className="w-8 h-8 bg-gradient-to-br from-synth-neonPink to-synth-neonPurple flex items-center justify-center font-display text-white text-sm font-bold shadow-neon-pink shrink-0">
            JS
          </div>
          <h2 className="text-base md:text-lg font-display text-synth-text tracking-widest uppercase truncate">
            Joshua Sibanda
          </h2>
          <span className="text-synth-neonCyan text-xs font-display hidden sm:inline shrink-0">
            // v3.0
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-4">
          <ul className="flex items-center space-x-6 mr-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-synth-textMuted hover:text-synth-neonCyan transition-colors duration-150 font-display text-xs uppercase tracking-widest relative group"
                >
                  {item.label}
                  <span className="absolute bottom-[-4px] left-0 w-0 h-0.5 bg-gradient-to-r from-synth-neonPink to-synth-neonCyan transition-all duration-200 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <VersionSwitcher />

          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-display text-synth-text border border-synth-neonPink/60 hover:border-synth-neonPink hover:bg-synth-neonPink hover:text-synth-bg hover:shadow-neon-pink transition-all duration-150 tracking-wider"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            RESUME
          </a>

          <div className="hidden xl:flex items-center font-display text-[11px] tracking-widest">
            <span className="text-synth-neonPink animate-pulse mr-1.5">●</span>
            <span className="text-synth-neonCyan">LIVE</span>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden relative z-10">
          <VersionSwitcher />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-synth-textMuted hover:text-synth-neonCyan transition-colors focus:outline-none p-1"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-synth-bgSecondary border-b border-synth-neonPink/50 py-4 px-6 lg:hidden flex flex-col space-y-3 shadow-[0_8px_32px_rgba(255,42,109,0.2)] z-50">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-synth-textMuted hover:text-synth-neonCyan transition-colors duration-150 font-display text-sm uppercase tracking-widest py-2 border-b border-synth-border/50"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-synth-neonPink font-display text-sm py-2"
            >
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              DOWNLOAD RESUME
            </a>
          </div>
        )}
      </nav>
      <div className="h-[2px] w-full bg-gradient-to-r from-synth-neonPink via-synth-neonPurple to-synth-neonCyan" aria-hidden="true" />
    </header>
  );
};

export default Header;