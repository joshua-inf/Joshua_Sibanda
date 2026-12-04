"use client";

import React, { useState, useEffect, useRef } from "react";
import heroPhoto from "../../assets/PHOTO-2026-02-04-22-48-57 2.jpg";
import MatrixRain from "../MatrixRain";

const bootLines = [
  "> INITIALIZING PORTFOLIO v2.0...",
  "> LOADING TERMINAL INTERFACE...",
  "> MOUNTING FILESYSTEM...",
  "> ESTABLISHING NEURAL LINK...",
  "> SYNCING WITH GITHUB...",
  "> FETCHING PROJECT DATA...",
  "> COMPILING SKILLS MATRIX...",
  "> DECRYPTING CONTACT PROTOCOLS...",
  "> SYSTEM READY.",
  "",
  "joshua@portfolio:~$ whoami",
  "joshua sibanda",
  "joshua@portfolio:~$ cat /etc/motd",
  "",
  "  ██╗  ██╗ █████╗ ██████╗ ██╗  ██╗███████╗",
  "  ██║  ██║██╔══██╗██╔══██╗██║ ██╔╝██╔════╝",
  "  ███████║███████║██████╔╝█████╔╝ █████╗  ",
  "  ██╔══██║██╔══██║██╔══██╗██╔═██╗ ██╔══╝  ",
  "  ██║  ██║██║  ██║██║  ██║██║  ██╗███████╗",
  "  ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝",
  "",
  "  Information Systems Student & Full-Stack Developer",
  "  Kamwala South, Lusaka, Zambia",
  "  Copperbelt University",
  "",
  "joshua@portfolio:~$ ",
];

const typewriterLines = [
  "Motivated Information Systems student at Copperbelt University",
  "with hands-on experience building scalable web and mobile systems.",
  "Proficient in JavaScript, Flutter, React, .NET (C#), and modern",
  "cloud infrastructure — passionate about applying technical skills",
  "and creativity to innovative software projects.",
];

const Hero: React.FC = () => {
  const [bootIndex, setBootIndex] = useState(0);
  const [showTypewriter, setShowTypewriter] = useState(false);
  const [typewriterIndex, setTypewriterIndex] = useState(0);
  const [typewriterChar, setTypewriterChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [showActions, setShowActions] = useState(false);
  const cursorRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const bootTimer = setInterval(() => {
      if (bootIndex < bootLines.length - 1) {
        setBootIndex(prev => prev + 1);
      } else {
        clearInterval(bootTimer);
        setTimeout(() => setShowTypewriter(true), 500);
      }
    }, 120);

    return () => clearInterval(bootTimer);
  }, [bootIndex]);

  useEffect(() => {
    if (!showTypewriter) return;

    const typeTimer = setInterval(() => {
      if (typewriterIndex < typewriterLines.length) {
        const currentLine = typewriterLines[typewriterIndex];
        if (typewriterChar < currentLine.length) {
          setTypewriterChar(prev => prev + 1);
        } else {
          setTypewriterChar(0);
          setTypewriterIndex(prev => prev + 1);
        }
      } else {
        clearInterval(typeTimer);
        setTimeout(() => setShowActions(true), 800);
      }
    }, 25);

    return () => clearInterval(typeTimer);
  }, [showTypewriter, typewriterIndex, typewriterChar]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(cursorTimer);
  }, []);

  const displayedBootLines = bootLines.slice(0, bootIndex + 1);

  return (
    <section
      id="home"
      className="min-h-screen flex items-center py-20 relative overflow-hidden"
      aria-label="Hero Section"
    >
      <MatrixRain />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 xl:gap-16 items-start">
          <div className="w-full">
            <div className="terminal-window max-w-full">
              <div className="terminal-header">
                <div className="terminal-dot terminal-dot-close" />
                <div className="terminal-dot terminal-dot-minimize" />
                <div className="terminal-dot terminal-dot-maximize" />
                <span className="terminal-title">hero.sh — bash</span>
              </div>
              <div className="p-6 font-terminal text-sm leading-relaxed h-[420px] overflow-y-auto">
                <div className="space-y-1 text-terminal-textMuted">
                  {displayedBootLines.map((line, i) => (
                    <div key={i} className={i >= bootLines.length - 2 ? "text-terminal-green" : ""}>
                      <span className="terminal-prompt">joshua@portfolio:~$ </span>
                      <span className={line.startsWith(">") ? "text-terminal-amber" : line.startsWith("joshua") ? "text-terminal-text" : "text-terminal-textMuted"}>
                        {line}
                      </span>
                    </div>
                  ))}
                </div>

                {showTypewriter && (
                  <div className="mt-4 pt-4 border-t border-terminal-border/50">
                    <div className="space-y-2 text-terminal-text">
                      {typewriterLines.slice(0, typewriterIndex).map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                      {typewriterIndex < typewriterLines.length && (
                        <div className="flex items-baseline gap-1">
                          <span className="terminal-prompt">joshua@portfolio:~$ </span>
                          <span>
                            {typewriterLines[typewriterIndex].slice(0, typewriterChar)}
                            {showCursor && <span className="terminal-cursor" ref={cursorRef} aria-hidden="true" />}
                          </span>
                        </div>
                      )}
                      {typewriterIndex >= typewriterLines.length && (
                        <div className="flex items-baseline gap-1">
                          <span className="terminal-prompt">joshua@portfolio:~$ </span>
                          <span className="text-terminal-green animate-blink">_</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative boot-sequence w-full max-w-md lg:max-w-lg" style={{ animationDelay: '1.2s' }}>
              <div className="terminal-window w-full h-[420px] lg:h-[460px] max-w-full overflow-hidden">
                <div className="terminal-header border-b border-terminal-border">
                  <div className="terminal-dot terminal-dot-close" />
                  <div className="terminal-dot terminal-dot-minimize" />
                  <div className="terminal-dot terminal-dot-maximize" />
                  <span className="terminal-title">profile.img — viewer</span>
                </div>
                <div className="w-full h-full relative">
                  <img
                    src={heroPhoto.src}
                    alt="Joshua Sibanda"
                    className="w-full h-full object-cover object-top opacity-90"
                    style={{ filter: 'contrast(1.1) brightness(0.9) saturate(0.8)' }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-terminal-bg/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-terminal-green text-xs font-terminal opacity-70">
                    <div>&gt; file: profile.jpg</div>
                    <div>&gt; size: 2.4 MB</div>
                    <div>&gt; modified: 2026-02-04</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-2 border-terminal-green/30 pointer-events-none hidden md:block" />
            </div>
          </div>
        </div>

        {showActions && (
          <div className="mt-10 flex flex-col sm:flex-row gap-4 boot-sequence" style={{ animationDelay: '2.8s' }}>
            <a
              href="#projects"
              className="btn-terminal btn-terminal-primary text-center"
            >
              cat ./projects/featured
            </a>
            <a
              href="#contact"
              className="btn-terminal text-center"
            >
              ./scripts/contact.sh
            </a>
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-terminal text-center"
            >
              less ./docs/resume.pdf
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;