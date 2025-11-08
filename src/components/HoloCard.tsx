"use client";

import { ReactNode } from "react";

interface HoloCardProps {
  title: string;
  children: ReactNode;
  delay?: number;
}

export default function HoloCard({ title, children, delay = 0 }: HoloCardProps) {
  return (
    <div
      className="holo-card group relative overflow-hidden rounded-2xl backdrop-blur-xl bg-gradient-to-br from-purple-900/20 via-cyan-900/10 to-purple-900/20 border border-cyan-400/30 p-6 hover:border-cyan-300/60 transition-all duration-500 hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(0,255,255,0.3)]"
      style={{
        animation: `float ${3 + delay}s ease-in-out infinite`,
        animationDelay: `${delay}s`,
      }}
    >
      {/* Neon glow effect */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-500/10 to-purple-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      {/* Content */}
      <div className="relative z-10">
        <h3 className="text-2xl font-bold mb-4 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 neon-text">
          {title}
        </h3>
        <div className="text-cyan-100/80 space-y-3">
          {children}
        </div>
      </div>

      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-20 h-20 border-t-2 border-l-2 border-cyan-400/50 rounded-tl-2xl" />
      <div className="absolute bottom-0 right-0 w-20 h-20 border-b-2 border-r-2 border-purple-400/50 rounded-br-2xl" />
    </div>
  );
}
