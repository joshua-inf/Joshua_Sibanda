"use client";

import React, { useState, useEffect, useRef } from "react";
import heroPhoto from "../../assets/PHOTO-2026-02-04-22-48-57 2.jpg";

interface BootLine {
  type: "status" | "command" | "banner" | "info" | "blank";
  text: string;
}

const bootLines: BootLine[] = [
  { type: "status", text: "> INITIALIZING Y2K PORTFOLIO v4.0..." },
  { type: "status", text: "> LOADING PIXEL FONTS & GLITTER ENGINE..." },
  { type: "status", text: "> ESTABLISHING 56K DIAL-UP CONNECTION..." },
  { type: "status", text: "> SYSTEM ONLINE." },
  { type: "blank", text: "" },
  { type: "command", text: "whoami" },
  { type: "info", text: "Joshua Sibanda" },
  { type: "command", text: "type MOTD.TXT" },
  { type: "blank", text: "" },
  { type: "banner", text: "░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░" },
  { type: "banner", text: "★  JOSHUA SIBANDA // PORTFOLIO v4  ★" },
  { type: "banner", text: "░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░░" },
  { type: "blank", text: "" },
  { type: "info", text: "Information Systems Student & Full-Stack Developer" },
  { type: "info", text: "Kamwala South, Lusaka, Zambia · Copperbelt University" },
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
  const cursorRef = useRef<HTMLSpanElement>(null);
  const terminalBodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bootIndex < bootLines.length - 1) {
      const bootTimer = setTimeout(() => {
        setBootIndex((prev) => prev + 1);
      }, 65);
      return () => clearTimeout(bootTimer);
    }
    const startTypewriter = setTimeout(() => setShowTypewriter(true), 250);
    return () => clearTimeout(startTypewriter);
  }, [bootIndex]);

  useEffect(() => {
    if (!showTypewriter || typewriterIndex >= typewriterLines.length) return;

    const currentLine = typewriterLines[typewriterIndex];
    const typeTimer = setTimeout(() => {
      if (typewriterChar < currentLine.length) {
        setTypewriterChar((prev) => prev + 1);
      } else {
        setTypewriterChar(0);
        setTypewriterIndex((prev) => prev + 1);
      }
    }, 16);

    return () => clearTimeout(typeTimer);
  }, [showTypewriter, typewriterIndex, typewriterChar]);

  useEffect(() => {
    if (terminalBodyRef.current) {
      terminalBodyRef.current.scrollTop = terminalBodyRef.current.scrollHeight;
    }
  }, [bootIndex, typewriterIndex, typewriterChar]);

  useEffect(() => {
    const cursorTimer = setInterval(() => {
      setShowCursor((prev) => !prev);
    }, 530);
    return () => clearInterval(cursorTimer);
  }, []);

  const displayedBootLines = bootLines.slice(0, bootIndex + 1);

  return (
    <section
      id="home"
      className="scroll-mt-28 min-h-[calc(100vh-6rem)] flex items-center py-12 md:py-16 relative overflow-hidden"
      aria-label="Hero Section"
    >
      <div className="y2k-sparkle top-10 left-20 pointer-events-none" style={{ animationDelay: '0s' }} aria-hidden="true" />
      <div className="y2k-sparkle top-20 right-20 pointer-events-none" style={{ animationDelay: '0.3s' }} aria-hidden="true" />
      <div className="y2k-sparkle bottom-20 left-10 pointer-events-none" style={{ animationDelay: '0.6s' }} aria-hidden="true" />
      <div className="y2k-sparkle bottom-24 right-10 pointer-events-none" style={{ animationDelay: '0.9s' }} aria-hidden="true" />

      <div className="container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          <div className="w-full">
            <div className="y2k-window max-w-full boot-sequence-y2k">
              <div className="y2k-header">
                <div className="y2k-button y2k-button-close" />
                <div className="y2k-button y2k-button-minimize" />
                <div className="y2k-button y2k-button-maximize" />
                <span className="y2k-title">C:\JOSHUA\WELCOME.BAT</span>
              </div>
              <div
                ref={terminalBodyRef}
                className="p-5 md:p-6 font-mono text-sm leading-relaxed h-[420px] overflow-y-auto bg-y2k-bgCard"
              >
                <div className="space-y-1">
                  {displayedBootLines.map((line, i) => {
                    if (line.type === "blank") {
                      return <div key={i} className="h-2" />;
                    }
                    if (line.type === "command") {
                      return (
                        <div key={i}>
                          <span className="text-y2k-pinkDark font-bold">C:\JOSHUA&gt; </span>
                          <span className="text-y2k-text font-bold">{line.text}</span>
                        </div>
                      );
                    }
                    if (line.type === "status") {
                      return (
                        <div key={i} className="text-y2k-orangeDark font-semibold">
                          {line.text}
                        </div>
                      );
                    }
                    if (line.type === "banner") {
                      return (
                        <div key={i} className="text-y2k-pinkDark font-bold">
                          {line.text}
                        </div>
                      );
                    }
                    return (
                      <div key={i} className="text-y2k-text font-medium pl-2">
                        {line.text}
                      </div>
                    );
                  })}
                </div>

                {showTypewriter && (
                  <div className="mt-4 pt-4 border-t-2 border-y2k-border">
                    <div className="space-y-1.5 text-y2k-text font-medium">
                      {typewriterLines.slice(0, typewriterIndex).map((line, i) => (
                        <div key={i}>{line}</div>
                      ))}
                      {typewriterIndex < typewriterLines.length && (
                        <div>
                          <span className="text-y2k-pinkDark font-bold">C:\JOSHUA&gt; </span>
                          <span>
                            {typewriterLines[typewriterIndex].slice(0, typewriterChar)}
                            {showCursor && (
                              <span
                                className="inline-block w-2 h-4 bg-y2k-pinkDark animate-blink align-middle ml-0.5"
                                ref={cursorRef}
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        </div>
                      )}
                      {typewriterIndex >= typewriterLines.length && (
                        <div className="pt-1">
                          <span className="text-y2k-pinkDark font-bold">C:\JOSHUA&gt; </span>
                          <span className="text-y2k-limeDark font-bold animate-blink">_</span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <div className="relative boot-sequence-y2k w-full max-w-sm md:max-w-md" style={{ animationDelay: '0.15s' }}>
              <div className="y2k-window w-full overflow-hidden">
                <div className="y2k-header border-b-4 border-y2k-borderDark">
                  <div className="y2k-button y2k-button-close" />
                  <div className="y2k-button y2k-button-minimize" />
                  <div className="y2k-button y2k-button-maximize" />
                  <span className="y2k-title">PROFILE.BMP — MS PAINT</span>
                </div>
                <div className="w-full h-[380px] md:h-[420px] relative bg-y2k-bgSecondary">
                  <img
                    src={heroPhoto.src}
                    alt="Joshua Sibanda"
                    className="w-full h-full object-cover object-top"
                    style={{
                      filter: 'contrast(1.06) saturate(1.1)',
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-y2k-text/85 backdrop-blur-sm border-t-2 border-y2k-pink px-3 py-2 text-y2k-limeBright text-xs font-mono flex flex-wrap justify-between gap-2">
                    <span>&gt; PROFILE.BMP</span>
                    <span className="text-y2k-cyan">2.4 MB</span>
                    <span className="text-y2k-pinkLight">LUSAKA, ZM</span>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 border-4 border-y2k-pink pointer-events-none hidden md:block animate-bounce-slow" />
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 boot-sequence-y2k" style={{ animationDelay: '0.25s' }}>
          <a
            href="#projects"
            className="y2k-btn y2k-btn-primary text-center font-bold"
          >
            ★ OPEN PROJECT FOLDER
          </a>
          <a
            href="#contact"
            className="y2k-btn y2k-btn-cyan text-center"
          >
            ✎ SIGN GUESTBOOK
          </a>
          <a
            href="/resume.html"
            target="_blank"
            rel="noopener noreferrer"
            className="y2k-btn y2k-btn-outline text-center font-bold"
          >
            📄 VIEW RESUME.TXT
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;