"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Sun, Moon, Download } from "lucide-react";

const Header: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  useEffect(() => {
    const isDark = document.documentElement.classList.contains('dark');
    const activeTheme = isDark ? 'dark' : 'light';
    setTimeout(() => {
      setTheme(activeTheme);
    }, 0);
  }, []);

  const toggleTheme = () => {
    if (theme === 'dark') {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
      setTheme('light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
      setTheme('dark');
    }
  };

  const menuItems = [
    { label: "Work", href: "/projects" },
    { label: "Skills", href: "/skills" },
    { label: "Writing", href: "/blog" },
    { label: "Contact", href: "/#contact" },
  ];

  return (
    <header className="fixed top-0 w-full bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-sm border-b border-stone-200 dark:border-stone-800 z-50 transition-colors duration-300">
      <nav className="container flex justify-between items-center py-4 relative">
        <Link href="/#home" className="logo flex items-center gap-2 relative z-10">
          <img
            src="/images/joshuaIcon.png"
            alt="Logo"
            className="w-8 h-8 rounded-full object-cover"
          />
          <h2 className="text-xl font-heading font-medium text-ink-900 dark:text-stone-50 transition-colors">Joshua Sibanda</h2>
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <ul className="flex space-x-8 mr-2">
            {menuItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-ink-500 dark:text-ink-200 hover:text-ink-900 dark:hover:text-stone-50 transition-colors duration-300 font-body text-sm font-medium"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>

          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-body font-medium text-ink-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 hover:border-ink-900 dark:hover:border-stone-300 rounded-lg transition-colors"
          >
            <Download size={14} />
            Resume
          </a>

          <button
            onClick={toggleTheme}
            className="p-2 text-ink-500 dark:text-ink-200 hover:bg-stone-200 dark:hover:bg-stone-800 rounded-lg transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden relative z-10">
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-body font-medium text-ink-900 dark:text-stone-100 border border-stone-300 dark:border-stone-700 rounded-lg"
            aria-label="Download Resume"
          >
            <Download size={13} />
          </a>
          <button
            onClick={toggleTheme}
            className="p-2 text-ink-500 dark:text-ink-200 hover:bg-stone-200 dark:hover:bg-stone-800 rounded-lg transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="text-ink-500 dark:text-ink-200 focus:outline-none"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-stone-50 dark:bg-stone-950 border-b border-stone-200 dark:border-stone-800 py-4 px-6 md:hidden flex flex-col space-y-4 shadow-xl z-50 transition-colors duration-300">
            {menuItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="text-ink-500 dark:text-ink-200 hover:text-ink-900 dark:hover:text-stone-50 transition-colors duration-300 font-body text-sm font-medium py-1"
              >
                {item.label}
              </Link>
            ))}
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-ink-900 dark:text-stone-100 font-body text-sm font-medium py-1"
            >
              <Download size={14} />
              Download Resume
            </a>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;