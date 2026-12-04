"use client";

import React, { useState } from "react";
import Link from "next/link";
import VersionSwitcher from "./VersionSwitcher";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "WORK", href: "/v4#projects" },
    { label: "SKILLS", href: "/v4#skills" },
    { label: "WRITING", href: "/v4#blog-section" },
    { label: "GUESTBOOK", href: "/v4#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-y2k-bg/95 backdrop-blur-sm border-b-4 border-y2k-border z-50">
      <nav className="container flex justify-between items-center py-3 relative z-10">
        <Link href="/v4#home" className="logo flex items-center gap-2.5 relative z-10 min-w-0">
          <div className="w-8 h-8 bg-y2k-pink border-2 border-y2k-pinkDark flex items-center justify-center font-pixel text-white text-xs font-bold shadow-y2k-sm shrink-0">
            JS
          </div>
          <h2 className="text-sm sm:text-base font-pixel text-y2k-text tracking-wider truncate">
            Joshua Sibanda
          </h2>
          <span className="text-y2k-pinkDark text-[11px] font-pixel hidden sm:inline shrink-0">
            [v4.0]
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-4">
          <ul className="flex items-center space-x-5 mr-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-y2k-text hover:text-y2k-pinkDark transition-colors duration-150 font-pixel text-[11px] uppercase tracking-wider relative group"
                >
                  {item.label}
                  <span className="absolute bottom-[-4px] left-0 w-0 h-1 bg-y2k-pink transition-all duration-200 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          <VersionSwitcher />

          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-pixel text-y2k-text bg-y2k-bgCard border-2 border-y2k-border hover:border-y2k-pinkDark hover:bg-y2k-pink hover:text-white rounded-none transition-all duration-150 shadow-y2k-sm"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            RESUME
          </a>

          <div className="hidden xl:flex items-center">
            <span className="text-y2k-textMuted text-xs font-mono px-1">[</span>
            <span className="text-y2k-limeDark text-xs font-mono animate-pulse">●</span>
            <span className="text-y2k-textMuted text-xs font-mono px-1">]</span>
            <span className="text-y2k-text font-mono font-bold text-xs ml-1">ONLINE</span>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden relative z-10">
          <VersionSwitcher />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-y2k-text hover:text-y2k-pinkDark transition-colors focus:outline-none p-1"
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
          <div className="absolute top-full left-0 w-full bg-y2k-bgSecondary border-b-4 border-y2k-border py-4 px-6 lg:hidden flex flex-col space-y-3 shadow-y2k-lg z-50">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-y2k-text hover:text-y2k-pinkDark transition-colors duration-150 font-pixel text-xs uppercase tracking-wider py-2 border-b border-y2k-border/50"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-y2k-text font-pixel text-xs py-2 border-t-2 border-y2k-border/50"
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

      <div className="y2k-marquee bg-y2k-text text-y2k-cyan border-t-2 border-y2k-pinkDark py-1 text-[11px] font-mono tracking-wider">
        <div className="y2k-marquee-content">
          <span>★ WELCOME TO JOSHUA SIBANDA&apos;S HOMEPAGE v4.0 ★</span>
          <span className="text-y2k-pinkLight">FULL-STACK &amp; CLOUD DEVELOPER</span>
          <span className="text-y2k-limeBright">● OPEN FOR OPPORTUNITIES ●</span>
          <span>SIGN THE GUESTBOOK BELOW!</span>
          <span>★ WELCOME TO JOSHUA SIBANDA&apos;S HOMEPAGE v4.0 ★</span>
          <span className="text-y2k-pinkLight">FULL-STACK &amp; CLOUD DEVELOPER</span>
          <span className="text-y2k-limeBright">● OPEN FOR OPPORTUNITIES ●</span>
          <span>SIGN THE GUESTBOOK BELOW!</span>
        </div>
      </div>
    </header>
  );
};

export default Header;