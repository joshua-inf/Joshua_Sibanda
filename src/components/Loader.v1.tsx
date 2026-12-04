"use client";

import React, { useEffect, useState } from "react";

const Loader: React.FC<{ duration?: number }> = ({ duration = 2000 }) => {
    const [show, setShow] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setShow(false), duration);
        return () => clearTimeout(timer);
    }, [duration]);

    if (!show) return null;

    return (
        <div
            className="fixed inset-0 bg-ink-900 flex flex-col items-center justify-center z-50 transition-opacity duration-500"
            style={{ opacity: show ? 1 : 0 }}
        >
            <div className="w-14 h-14 rounded-full overflow-hidden border border-stone-800 mb-6">
                <img
                    src="/images/joshuaIcon.png"
                    alt="Loading"
                    className="w-full h-full object-cover"
                />
            </div>
            <span className="text-stone-400 text-sm font-body font-light tracking-[0.2em]">
                LOADING
            </span>
        </div>
    );
};

export default Loader;