"use client";

import React, { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";

interface VersionOption {
  id: string;
  label: string;
  href: string;
  theme: string;
}

const versions: VersionOption[] = [
  { id: "v1", label: "BASE v1", href: "/", theme: "base" },
  { id: "v2", label: "TERMINAL v2", href: "/v2", theme: "terminal" },
  { id: "v3", label: "SYNTHWAVE v3", href: "/v3", theme: "synthwave" },
  { id: "v4", label: "Y2K v4", href: "/v4", theme: "y2k" },
];

const themeStyles = {
  base: {
    button: "bg-stone-100 dark:bg-stone-900 border border-stone-300 dark:border-stone-700 hover:border-ink-900 dark:hover:border-stone-300 text-ink-900 dark:text-stone-100 rounded-lg",
    buttonAccent: "text-ink-500 dark:text-ink-200",
    buttonMuted: "text-ink-500 dark:text-ink-200",
    dropdown: "bg-stone-50 dark:bg-stone-950 border border-stone-200 dark:border-stone-800 rounded-lg shadow-xl overflow-hidden",
    dropdownHeader: "border-b border-stone-200 dark:border-stone-800 bg-stone-100/70 dark:bg-stone-900/70 px-3 py-2 flex items-center gap-1.5",
    dropdownDot: "w-2.5 h-2.5 rounded-full",
    dropdownDotClose: "bg-stone-400 dark:bg-stone-600",
    dropdownDotMinimize: "bg-stone-300 dark:bg-stone-700",
    dropdownDotMaximize: "bg-stone-300 dark:bg-stone-700",
    dropdownTitle: "text-ink-500 dark:text-ink-200 text-[11px] font-body ml-1.5 select-none",
    itemActive: "bg-ink-900 dark:bg-stone-100 text-stone-50 dark:text-stone-950 rounded-md",
    itemInactive: "text-ink-500 dark:text-ink-200 hover:text-ink-900 dark:hover:text-stone-50 hover:bg-stone-200/70 dark:hover:bg-stone-800 rounded-md",
    arrow: "text-ink-500 dark:text-ink-200",
  },
  terminal: {
    button: "bg-terminal-bgCard border border-terminal-border hover:border-terminal-green text-terminal-text",
    buttonAccent: "text-terminal-green",
    buttonMuted: "text-terminal-textMuted",
    dropdown: "terminal-window",
    dropdownHeader: "border-b border-terminal-border flex items-center gap-1.5",
    dropdownDot: "terminal-dot",
    dropdownDotClose: "terminal-dot-close",
    dropdownDotMinimize: "terminal-dot-minimize",
    dropdownDotMaximize: "terminal-dot-maximize",
    dropdownTitle: "terminal-title",
    itemActive: "bg-terminal-green text-terminal-bg font-bold",
    itemInactive: "text-terminal-textMuted hover:text-terminal-green hover:bg-terminal-bgCard",
    arrow: "text-terminal-textMuted",
  },
  synthwave: {
    button: "bg-synth-bgCard border border-synth-border hover:border-synth-neonCyan text-synth-text",
    buttonAccent: "text-synth-neonPink",
    buttonMuted: "text-synth-textDim",
    dropdown: "synth-window",
    dropdownHeader: "border-b border-synth-border flex items-center gap-1.5",
    dropdownDot: "synth-dot",
    dropdownDotClose: "synth-dot-close",
    dropdownDotMinimize: "synth-dot-minimize",
    dropdownDotMaximize: "synth-dot-maximize",
    dropdownTitle: "synth-title",
    itemActive: "bg-synth-neonPink text-synth-bg font-bold",
    itemInactive: "text-synth-textMuted hover:text-synth-neonCyan hover:bg-synth-bgCard",
    arrow: "text-synth-neonCyan",
  },
  y2k: {
    button: "bg-y2k-bgCard border-2 border-y2k-border hover:border-y2k-pinkDark text-y2k-text shadow-y2k-sm",
    buttonAccent: "text-y2k-pinkDark",
    buttonMuted: "text-y2k-textMuted",
    dropdown: "y2k-window",
    dropdownHeader: "y2k-header border-b-2 border-y2k-borderDark",
    dropdownDot: "y2k-button",
    dropdownDotClose: "y2k-button-close",
    dropdownDotMinimize: "y2k-button-minimize",
    dropdownDotMaximize: "y2k-button-maximize",
    dropdownTitle: "y2k-title",
    itemActive: "bg-y2k-pink text-white shadow-y2k-sm font-bold",
    itemInactive: "text-y2k-text hover:text-y2k-pinkDark hover:bg-y2k-bgSecondary",
    arrow: "text-y2k-pinkDark",
  },
};

const VersionSwitcher: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname() || "/";

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  let currentVersion = "v1";
  let currentTheme = "base";
  if (pathname.startsWith("/v3")) {
    currentVersion = "v3";
    currentTheme = "synthwave";
  } else if (pathname.startsWith("/v4")) {
    currentVersion = "v4";
    currentTheme = "y2k";
  } else if (pathname.startsWith("/v2")) {
    currentVersion = "v2";
    currentTheme = "terminal";
  }

  const current = versions.find((v) => v.id === currentVersion);
  const styles = themeStyles[currentTheme as keyof typeof themeStyles];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 font-mono text-xs uppercase tracking-wider transition-colors duration-200 whitespace-nowrap ${styles.button}`}
        aria-label="Switch portfolio version"
        aria-expanded={isOpen}
      >
        <span className={styles.buttonAccent}>[</span>
        <span className="text-current">{current?.label}</span>
        <span className={styles.buttonAccent}>]</span>
        <svg
          className={`w-3.5 h-3.5 ${styles.arrow} transition-transform ${isOpen ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className={`absolute right-0 top-full mt-2 z-50 ${styles.dropdown} min-w-[190px] animate-fade-in`}>
          <div className={`${styles.dropdownHeader} px-3 py-2`}>
            <div className={`${styles.dropdownDot} ${styles.dropdownDotClose}`} />
            <div className={`${styles.dropdownDot} ${styles.dropdownDotMinimize}`} />
            <div className={`${styles.dropdownDot} ${styles.dropdownDotMaximize}`} />
            <span className={`${styles.dropdownTitle} ml-1.5`}>version.select</span>
          </div>
          <div className="p-1.5 space-y-0.5">
            {versions.map((version) => (
              <a
                key={version.id}
                href={version.href}
                onClick={(e) => {
                  e.preventDefault();
                  setIsOpen(false);
                  window.location.assign(version.href);
                }}
                className={`block px-3 py-2 text-xs font-mono uppercase tracking-wider transition-colors ${
                  version.id === currentVersion
                    ? styles.itemActive
                    : styles.itemInactive
                }`}
              >
                {version.label}
              </a>
            ))}
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(-4px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.15s ease-out;
        }
        .text-current {
          color: inherit;
        }
      `}</style>
    </div>
  );
};

export default VersionSwitcher;