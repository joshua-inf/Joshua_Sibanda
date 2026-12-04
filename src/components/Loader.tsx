"use client";

import React, { useEffect, useState } from "react";
import MatrixRain from "./MatrixRain";

const bootMessages = [
  "INITIALIZING SYSTEM...",
  "LOADING KERNEL MODULES...",
  "MOUNTING FILESYSTEMS...",
  "STARTING NETWORK SERVICES...",
  "INITIALIZING GRAPHICS DRIVER...",
  "LOADING PORTFOLIO DATA...",
  "SYNCING WITH REMOTE REPOS...",
  "VERIFYING INTEGRITY...",
  "SYSTEM READY",
  "WELCOME BACK, JOSHUA",
];

const Loader: React.FC<{ duration?: number }> = ({ duration = 3000 }) => {
  const [show, setShow] = useState(true);
  const [currentMessage, setCurrentMessage] = useState(0);
  const [dots, setDots] = useState("");
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const msgTimer = setInterval(() => {
      if (currentMessage < bootMessages.length - 1) {
        setCurrentMessage(prev => prev + 1);
      }
    }, duration / bootMessages.length);

    const dotTimer = setInterval(() => {
      setDots(prev => prev.length >= 3 ? "" : prev + ".");
    }, 300);

    const glitchTimer = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 50);
    }, 2000);

    const hideTimer = setTimeout(() => setShow(false), duration);

    return () => {
      clearInterval(msgTimer);
      clearInterval(dotTimer);
      clearInterval(glitchTimer);
      clearTimeout(hideTimer);
    };
  }, [currentMessage, duration]);

  if (!show) return null;

  return (
    <div
      className="fixed inset-0 bg-terminal-bg flex flex-col items-center justify-center z-50 transition-opacity duration-500 relative overflow-hidden"
      style={{ opacity: show ? 1 : 0 }}
    >
      <MatrixRain style={{ opacity: 0.1 }} />

      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className={`w-20 h-20 bg-terminal-green flex items-center justify-center font-terminal text-terminal-bg text-3xl font-bold border-4 border-terminal-green ${glitch ? 'animate-glitch' : ''}`}>
          JS
        </div>

        <div className="text-center">
          <p className="text-terminal-green font-terminal text-lg tracking-wider uppercase mb-2">
            PORTFOLIO v2.0
          </p>
          <p className="text-terminal-textMuted font-terminal text-sm">
            TERMINAL EDITION
          </p>
        </div>

        <div className="terminal-window w-full max-w-md">
          <div className="terminal-header">
            <div className="terminal-dot terminal-dot-close" />
            <div className="terminal-dot terminal-dot-minimize" />
            <div className="terminal-dot terminal-dot-maximize" />
            <span className="terminal-title">boot.log — system initialization</span>
          </div>
          <div className="p-4 font-terminal text-sm h-48 overflow-y-auto">
            <div className="space-y-1">
              {bootMessages.slice(0, currentMessage + 1).map((msg, i) => (
                <div key={i} className={i === currentMessage ? 'text-terminal-green animate-flicker' : 'text-terminal-textMuted'}>
                  <span className="text-terminal-green">[  OK  ]</span> <span>{msg}</span>
                </div>
              ))}
              {currentMessage < bootMessages.length - 1 && (
                <div className="text-terminal-green">
                  <span className="text-terminal-amber">[ WORK ]</span> <span>{bootMessages[currentMessage + 1]}{dots}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-terminal-textMuted font-terminal text-xs">
          <span className="text-terminal-green">●</span>
          <span>PRESS ANY KEY TO CONTINUE</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes flicker {
          0%, 100% { opacity: 1; }
          50% { opacity: 0.5; }
        }
        @keyframes glitch {
          0%, 100% { transform: translate(0); }
          20% { transform: translate(-2px, 1px); }
          40% { transform: translate(2px, -1px); }
          60% { transform: translate(-1px, 2px); }
          80% { transform: translate(1px, -2px); }
        }
        .animate-flicker { animation: flicker 0.1s infinite; }
        .animate-glitch { animation: glitch 0.3s ease-in-out; }
      `}</style>
    </div>
  );
};

export default Loader;