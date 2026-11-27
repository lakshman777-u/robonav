import React from 'react';
import { useCarTrim } from '../context/CarTrimContext';

/**
 * AnimatedCyberBackground - Ultra-lightweight "Cool Eyes" Background
 * 
 * Replaces heavy 60 FPS canvas loop with GPU-accelerated CSS and SVG grid.
 * Zero CPU overhead, eliminates rendering lag, and provides a calm, eye-friendly
 * deep oceanic palette (slate/navy/soft cyan) that avoids eye fatigue.
 */
export const AnimatedCyberBackground: React.FC = () => {
  const { config } = useCarTrim();
  const accent = config?.primaryColor || '#38bdf8';

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#070b14]">
      {/* 1. Calm Ambient Radial Glows (Soft Cool Lighting) */}
      <div 
        className="absolute -top-[20%] left-1/2 -translate-x-1/2 w-[1000px] h-[550px] rounded-full opacity-20 blur-[130px] transition-all duration-700"
        style={{ background: `radial-gradient(circle, ${accent} 0%, transparent 70%)` }}
      />
      
      <div 
        className="absolute -bottom-[20%] -left-[10%] w-[800px] h-[500px] rounded-full opacity-15 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #0284c7 0%, transparent 70%)' }}
      />

      <div 
        className="absolute top-[40%] -right-[15%] w-[700px] h-[450px] rounded-full opacity-10 blur-[140px]"
        style={{ background: 'radial-gradient(circle, #0ea5e9 0%, transparent 70%)' }}
      />

      {/* 2. Micro SVG Isometric Grid (Crisp, High-Contrast, Zero-Lag) */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="cool-grid" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#38bdf8" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="1" fill="#38bdf8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#cool-grid)" />
      </svg>

      {/* 3. Subtle Horizon Horizon Line with Calm Glow */}
      <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#050811] via-[#070b14]/80 to-transparent" />
    </div>
  );
};
