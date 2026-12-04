"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import VersionSwitcher from "./VersionSwitcher";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname() || "/v2";

  const menuItems = [
    { label: "WORK", href: "/v2/projects" },
    { label: "SKILLS", href: "/v2/skills" },
    { label: "WRITING", href: "/v2/blog" },
    { label: "CONTACT", href: "/v2/#contact" },
  ];

  return (
    <header className="fixed top-0 left-0 w-full bg-terminal-bg/95 backdrop-blur-sm border-b border-terminal-border z-50">
      <nav className="container flex justify-between items-center py-3 relative z-10">
        <Link href="/v2#home" className="logo flex items-center gap-2.5 relative z-10 min-w-0">
          <div className="w-8 h-8 bg-terminal-green flex items-center justify-center font-terminal text-terminal-bg text-lg font-bold shrink-0">
            JS
          </div>
          <h2 className="text-lg font-terminal text-terminal-text tracking-wider truncate">
            ~/joshua-sibanda
          </h2>
          <span className="text-terminal-green text-xs font-mono hidden sm:inline shrink-0">
            [v2.0]
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-4">
          <ul className="flex items-center space-x-6 mr-2">
            {menuItems.map((item) => {
              const isActive = !item.href.includes("#") && pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className={`transition-colors duration-150 font-mono text-xs uppercase tracking-wider relative group flex items-center gap-1 ${
                      isActive
                        ? "text-terminal-green font-semibold"
                        : "text-terminal-textMuted hover:text-terminal-green"
                    }`}
                  >
                    <span className={isActive ? "text-terminal-green" : "text-terminal-borderBright group-hover:text-terminal-green"}>
                      ./
                    </span>
                    {item.label}
                    <span
                      className={`absolute bottom-[-4px] left-0 h-0.5 bg-terminal-green transition-all duration-200 ${
                        isActive ? "w-full" : "w-0 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          <VersionSwitcher />

          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono text-terminal-text border border-terminal-border hover:border-terminal-green hover:bg-terminal-green hover:text-terminal-bg rounded-none transition-all duration-150"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-3.5 h-3.5">
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
              <polyline points="7 10 12 15 17 10" />
              <line x1="12" y1="15" x2="12" y2="3" />
            </svg>
            RESUME
          </a>

          <div className="hidden xl:flex items-center font-mono text-xs">
            <span className="text-terminal-textMuted">[</span>
            <span className="text-terminal-green mx-1 animate-pulse">●</span>
            <span className="text-terminal-textMuted">]</span>
            <span className="text-terminal-textMuted ml-1.5">ONLINE</span>
          </div>
        </div>

        <div className="flex items-center gap-2 lg:hidden relative z-10">
          <VersionSwitcher />
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-terminal-textMuted hover:text-terminal-green transition-colors focus:outline-none p-1"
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
          <div className="absolute top-full left-0 w-full bg-terminal-bgSecondary border-b border-terminal-border py-4 px-6 lg:hidden flex flex-col space-y-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)] z-50">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-terminal-textMuted hover:text-terminal-green transition-colors duration-150 font-mono text-sm uppercase tracking-wider py-2 border-b border-terminal-border/50"
              >
                <span className="text-terminal-green mr-1.5">$</span>
                {item.label}
              </Link>
            ))}
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-terminal-text font-mono text-sm py-2"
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
    </header>
  );
};

export default Header;