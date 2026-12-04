"use client";

import React, { useEffect, useState } from "react";

interface MatrixRainProps {
  style?: React.CSSProperties;
}

const MatrixRain: React.FC<MatrixRainProps> = ({ style }) => {
  const [mounted, setMounted] = useState(false);
  const [columns, setColumns] = useState<Array<{ left: number; delay: number; duration: number; opacity: number; chars: string[] }>>([]);

  useEffect(() => {
    let mountedRef = true;
    const timer = setTimeout(() => {
      if (mountedRef) {
        setMounted(true);
        const newColumns = Array.from({ length: 20 }).map(() => ({
          left: Math.random() * 100,
          delay: Math.random() * 20,
          duration: 15 + Math.random() * 15,
          opacity: 0.02 + Math.random() * 0.03,
          chars: Array.from({ length: 30 }).map(() => 
            String.fromCharCode(0x30A0 + Math.floor(Math.random() * 96))
          ),
        }));
        setColumns(newColumns);
      }
    }, 0);
    return () => { mountedRef = false; clearTimeout(timer); };
  }, []);

  if (!mounted) {
    return <div className="matrix-rain" aria-hidden="true" style={style} />;
  }

  return (
    <div className="matrix-rain" aria-hidden="true" style={style}>
      {columns.map((col, i) => (
        <div
          key={i}
          className="matrix-column"
          style={{
            left: `${col.left}%`,
            animationDelay: `${col.delay}s`,
            animationDuration: `${col.duration}s`,
            opacity: col.opacity,
          }}
        >
          {col.chars.map((char, j) => (
            <div key={j} style={{ color: `hsl(${120 + Math.random() * 60}, 100%, ${30 + Math.random() * 40}%)` }}>
              {char}
            </div>
          ))}
        </div>
      ))}
    </div>
  );
};

export default MatrixRain;