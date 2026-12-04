"use client";

import React, { useState, useEffect, useRef } from "react";
import heroPhoto from "../../assets/PHOTO-2026-02-04-22-48-57 2.jpg";

const bootLines = [
  "> INITIALIZING SYNTHWAVE PORTFOLIO v3.0...",
  "> LOADING NEON GRID...",
  "> CALIBRATING CHROME SHADERS...",
  "> SYNCING WITH SYNTHESIZER...",
  "> ESTABLISHING RETRO-FUTURE LINK...",
  "> FETCHING HOLOGRAPHIC DATA...",
  "> RENDERING VIRTUAL REALITY...",
  "> DECRYPTING NEURAL INTERFACE...",
  "> SYSTEM ONLINE.",
  "",
  "USER@SYNTHWAVE:~$ whoami",
  "joshua sibanda",
  "USER@SYNTHWAVE:~$ cat /etc/motd",
  "",
  "  ██████╗ ██╗  ██╗ █████╗ ██████╗ ██╗  ██╗███████╗",
  "  ██╔══██╗██║  ██║██╔══██╗██╔══██╗██║ ██╔╝██╔════╝",
  "  ██████╔╝███████║███████║██████╔╝█████╔╝ █████╗  ",
  "  ██╔══██╗██╔══██║██╔══██║██╔══██╗██╔═██╗ ██╔══╝  ",
  "  ██║  ██║██║  ██║██║  ██║██║  ██║██║  ██╗███████╗",
  "  ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚═╝  ╚═╝╚══════╝",
  "",
  "  INFORMATION SYSTEMS STUDENT & FULL-STACK DEVELOPER",
  "  KAMWALA SOUTH, LUSAKA, ZAMBIA",
  "  COPPERBELT UNIVERSITY",
  "",
  "USER@SYNTHWAVE:~$ ",
];

const typewriterLines = [
  "MOTIVATED INFORMATION SYSTEMS STUDENT AT COPPERBELT UNIVERSITY",
  "WITH HANDS-ON EXPERIENCE BUILDING SCALABLE WEB AND MOBILE SYSTEMS.",
  "PROFICIENT IN JAVASCRIPT, FLUTTER, REACT, .NET (C#), AND MODERN",
  "CLOUD INFRASTRUCTURE — PASSIONATE ABOUT APPLYING TECHNICAL SKILLS",
  "AND CREATIVITY TO INNOVATIVE SOFTWARE PROJECTS.",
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
    }, 100);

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
    }, 15);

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
      <div className="grid-bg" aria-hidden="true" />
      <div className="grid-bg-pink" aria-hidden="true" />
      <div className="floating-orb floating-orb-pink top-1/4 left-1/4" aria-hidden="true" />
      <div className="floating-orb floating-orb-cyan top-1/3 right-1/5" aria-hidden="true" />
      <div className="floating-orb floating-orb-purple bottom-1/4 left-1/3" aria-hidden="true" />
      <div className="sun-gradient top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />
      <div className="grid-horizon" aria-hidden="true" />
      <div className="scanlines-overlay" aria-hidden="true" />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="max-w-xl">
            <div className="synth-window max-w-full boot-sequence-synth">
              <div className="synth-header">
                <div className="synth-dot synth-dot-close" />
                <div className="synth-dot synth-dot-minimize" />
                <div className="synth-dot synth-dot-maximize" />
                <span className="synth-title">hero.sh — bash</span>
              </div>
              <div className="p-6 font-mono text-sm leading-relaxed h-[420px] overflow-y-auto">
                <div className="space-y-1 text-synth-textDim">
                  {displayedBootLines.map((line, i) => (
                    <div key={i} className={i >= bootLines.length - 2 ? "text-synth-neonGreen" : ""}>
                      <span className="synth-prompt">USER@SYNTHWAVE:~$ </span>
                      <span className={line.startsWith(">") ? "text-synth-neonOrange" : line.startsWith("USER") ? "text-synth-text" : "text-synth-textDim"}>
                        {line}
                      </span>
                    </div>
                  ))}
                </div>

                {showTypewriter && (
                  <div className="mt-4 pt-4 border-t border-synth-border/50">
                    <div className="space-y-2 text-synth-text">
                      {typewriterLines.slice(0, typewriterIndex).map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                      {typewriterIndex < typewriterLines.length && (
                        <div className="flex items-baseline gap-1">
                          <span className="synth-prompt">USER@SYNTHWAVE:~$ </span>
                          <span>
                            {typewriterLines[typewriterIndex].slice(0, typewriterChar)}
                            {showCursor && <span className="synth-cursor" ref={cursorRef} aria-hidden="true" />}
                          </span>
                        </div>
                      )}
                      {typewriterIndex >= typewriterLines.length && (
                        <div className="flex items-baseline gap-1">
                          <span className="synth-prompt">USER@SYNTHWAVE:~$ </span>
                          <span className="text-synth-neonGreen animate-flicker">_</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative boot-sequence-synth" style={{ animationDelay: '1.2s' }}>
              <div className="synth-window w-72 h-96 md:w-80 md:h-[420px] overflow-hidden perspective-1000 transform-style-3d">
                <div className="synth-header border-b border-synth-border">
                  <div className="synth-dot synth-dot-close" />
                  <div className="synth-dot synth-dot-minimize" />
                  <div className="synth-dot synth-dot-maximize" />
                  <span className="synth-title">profile.img — viewer</span>
                </div>
                <div className="w-full h-full relative transform-style-3d">
                  <img
                    src={heroPhoto.src}
                    alt="Joshua Sibanda"
                    className="w-full h-full object-cover object-top opacity-90"
                    style={{ 
                      filter: 'contrast(1.1) brightness(0.9) saturate(0.8) hue-rotate(-10deg)',
                      transform: 'perspective(1000px) rotateY(-5deg) rotateX(5deg)',
                      transition: 'transform 0.3s ease-out',
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-synth-bg/60 via-transparent to-transparent pointer-events-none" />
                  <div className="absolute bottom-3 left-3 right-3 text-synth-neonGreen text-xs font-mono opacity-70">
                    <div>&gt; file: profile.jpg</div>
                    <div>&gt; size: 2.4 MB</div>
                    <div>&gt; modified: 2026-02-04</div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 border-2 border-synth-neonPink/30 pointer-events-none hidden md:block animate-pulse-slow" />
            </div>
          </div>
        </div>

        {showActions && (
          <div className="mt-10 flex flex-col sm:flex-row gap-4 boot-sequence-synth" style={{ animationDelay: '2.8s' }}>
            <a
              href="#projects"
              className="btn-synth btn-synth-primary text-center"
            >
              ACCESS PROJECT ARCHIVE
            </a>
            <a
              href="#contact"
              className="btn-synth btn-synth-cyan text-center"
            >
              ESTABLISH COMMS LINK
            </a>
            <a
              href="/resume.html"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-synth btn-synth-outline text-center"
            >
              VIEW PERSONNEL FILE
            </a>
          </div>
        )}
      </div>
    </section>
  );
};

export default Hero;