"use client";

import React, { useEffect, useState } from "react";

const bootMessages = [
  "INITIALIZING NEURAL INTERFACE...",
  "LOADING SYNTHWAVE KERNEL...",
  "CALIBRATING CHROME SHADERS...",
  "SYNCING WITH SYNTHESIZER...",
  "ESTABLISHING RETRO-FUTURE LINK...",
  "RENDERING VIRTUAL REALITY...",
  "DECRYPTING HOLOGRAPHIC DATA...",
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
      className="fixed inset-0 bg-synth-bg flex flex-col items-center justify-center z-50 transition-opacity duration-500 relative overflow-hidden"
      style={{ opacity: show ? 1 : 0 }}
    >
      <div className="grid-bg" aria-hidden="true" style={{ opacity: 0.2 }} />
      <div className="grid-bg-pink" aria-hidden="true" style={{ opacity: 0.1 }} />
      <div className="floating-orb floating-orb-pink top-1/4 left-1/4" aria-hidden="true" />
      <div className="floating-orb floating-orb-cyan top-1/3 right-1/5" aria-hidden="true" />
      <div className="floating-orb floating-orb-purple bottom-1/4 left-1/3" aria-hidden="true" />
      <div className="sun-gradient top-1/2 left-1/2 w-[600px] h-[600px] -translate-x-1/2 -translate-y-1/2" aria-hidden="true" />

      <div className="relative z-10 flex flex-col items-center gap-8">
        <div className={`w-24 h-24 bg-gradient-to-r from-synth-neonPink via-synth-neonPurple to-synth-neonCyan flex items-center justify-center font-synth text-synth-bg text-4xl font-bold rounded-none ${glitch ? 'animate-glitch' : ''} shadow-[0_0_20px_rgba(255,42,109,0.5)]`}>
          JS
        </div>

        <div className="text-center">
          <p className="text-synth-neonPink font-synth text-xl tracking-wider uppercase mb-2 neon-text-pink">
            PORTFOLIO v3.0
          </p>
          <p className="text-synth-neonCyan font-mono text-sm neon-text-cyan">
            SYNTHWAVE EDITION
          </p>
        </div>

        <div className="synth-window w-full max-w-md">
          <div className="synth-header">
            <div className="synth-dot synth-dot-close" />
            <div className="synth-dot synth-dot-minimize" />
            <div className="synth-dot synth-dot-maximize" />
            <span className="synth-title">boot.log — system initialization</span>
          </div>
          <div className="p-4 font-mono text-sm h-48 overflow-y-auto">
            <div className="space-y-1">
              {bootMessages.slice(0, currentMessage + 1).map((msg, i) => (
                <div key={i} className={i === currentMessage ? 'text-synth-neonGreen animate-flicker' : 'text-synth-textDim'}>
                  <span className="text-synth-neonGreen">[  OK  ]</span> <span>{msg}</span>
                </div>
              ))}
              {currentMessage < bootMessages.length - 1 && (
                <div className="text-synth-neonGreen">
                  <span className="text-synth-neonOrange">[ WORK ]</span> <span>{bootMessages[currentMessage + 1]}{dots}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-synth-textDim font-mono text-xs">
          <span className="text-synth-neonGreen animate-flicker">●</span>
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
          20% { transform: translate(-3px, 2px); }
          40% { transform: translate(3px, -2px); }
          60% { transform: translate(-2px, 3px); }
          80% { transform: translate(2px, -3px); }
        }
        .animate-flicker { animation: flicker 0.1s infinite; }
        .animate-glitch { animation: glitch 0.3s ease-in-out; }
      `}</style>
    </div>
  );
};

export default Loader;