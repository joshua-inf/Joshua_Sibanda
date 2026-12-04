"use client";

import React, { useEffect, useState } from "react";

const bootMessages = [
  "INITIALIZING Y2K PORTFOLIO v4.0...",
  "LOADING PIXEL SHADERS...",
  "CALIBRATING GLITTER EFFECTS...",
  "SYNCING WITH TAMAGOTCHI...",
  "ESTABLISHING DIAL-UP CONNECTION...",
  "FETCHING GIF ANIMATIONS...",
  "RENDERING COMIC SANS...",
  "DECRYPTING GUESTBOOK...",
  "SYSTEM ONLINE",
  "WELCOME BACK, USER",
];

const Loader: React.FC<{ duration?: number }> = ({ duration = 3500 }) => {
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
      className="fixed inset-0 bg-y2k-bg flex flex-col items-center justify-center z-50 transition-opacity duration-500 relative overflow-hidden"
      style={{ opacity: show ? 1 : 0 }}
    >
      <div className="bg-polka opacity-20 fixed inset-0" aria-hidden="true" />
      <div className="bg-stripes opacity-10 fixed inset-0" aria-hidden="true" />
      <div className="y2k-sparkle top-1/4 left-1/4" aria-hidden="true" />
      <div className="y2k-sparkle top-1/3 right-1/5" aria-hidden="true" />
      <div className="y2k-sparkle bottom-1/4 left-1/3" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className={`w-24 h-24 bg-gradient-to-r from-y2k-pink via-y2k-cyan to-y2k-lime flex items-center justify-center font-pixel text-white text-4xl font-bold border-4 border-y2k-pinkDark shadow-y2k ${glitch ? 'animate-wiggle' : ''}`}>
          JS
        </div>

        <div className="text-center">
          <p className="text-y2k-pink font-pixel text-xl tracking-wider uppercase mb-2 text-shadow-y2k">
            PORTFOLIO v4.0
          </p>
          <p className="text-y2k-cyan font-pixel text-sm text-shadow-y2k">
            Y2K EDITION
          </p>
        </div>

        <div className="y2k-window w-full max-w-md">
          <div className="y2k-header">
            <div className="y2k-button y2k-button-close" />
            <div className="y2k-button y2k-button-minimize" />
            <div className="y2k-button y2k-button-maximize" />
            <span className="y2k-title">boot.log - system initialization</span>
          </div>
          <div className="p-4 font-mono text-sm h-48 overflow-y-auto">
            <div className="space-y-1">
              {bootMessages.slice(0, currentMessage + 1).map((msg, i) => (
                <div key={i} className={i === currentMessage ? 'text-y2k-lime animate-blink' : 'text-y2k-textDim'}>
                  <span className="text-y2k-lime">[  OK  ]</span> <span>{msg}</span>
                </div>
              ))}
              {currentMessage < bootMessages.length - 1 && (
                <div className="text-y2k-lime">
                  <span className="text-y2k-orange">[ WORK ]</span> <span>{bootMessages[currentMessage + 1]}{dots}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-y2k-textDim font-mono text-xs">
          <span className="text-y2k-lime animate-blink">●</span>
          <span>PRESS ANY KEY TO CONTINUE</span>
        </div>
      </div>

      <style jsx>{`
        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
        @keyframes wiggle {
          0%, 100% { transform: rotate(-3deg); }
          50% { transform: rotate(3deg); }
        }
        .animate-blink { animation: blink 1s step-end infinite; }
        .animate-wiggle { animation: wiggle 0.5s ease-in-out infinite; }
      `}</style>
    </div>
  );
};

export default Loader;