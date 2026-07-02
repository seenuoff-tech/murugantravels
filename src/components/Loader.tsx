import React from 'react';

export default function Loader() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900 transition-opacity duration-500">
      <div className="relative flex flex-col items-center">
        {/* Tire SVG */}
        <svg 
          className="w-24 h-24 animate-[spin_1.5s_linear_infinite] text-orange-500" 
          viewBox="0 0 100 100" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Tire Outer Treads */}
          <circle cx="50" cy="50" r="42" stroke="currentColor" strokeWidth="16" strokeDasharray="10 6" />
          {/* Inner tube/rim */}
          <circle cx="50" cy="50" r="30" stroke="#3f3f46" strokeWidth="8" />
          <circle cx="50" cy="50" r="26" stroke="#52525b" strokeWidth="2" />
          {/* Hub */}
          <circle cx="50" cy="50" r="8" fill="#a1a1aa" />
          <circle cx="50" cy="50" r="12" stroke="#71717a" strokeWidth="3" />
          
          {/* Rim spokes (5 spokes like an alloy wheel) */}
          <g stroke="#a1a1aa" strokeWidth="6" strokeLinecap="round">
            <line x1="50" y1="26" x2="50" y2="40" />
            <line x1="27" y1="43" x2="39" y2="47" />
            <line x1="73" y1="43" x2="61" y2="47" />
            <line x1="35" y1="68" x2="44" y2="57" />
            <line x1="65" y1="68" x2="56" y2="57" />
          </g>
        </svg>
        <p className="mt-8 text-orange-500 font-bold tracking-[0.3em] uppercase text-sm animate-pulse">
          Preparing your trip...
        </p>
      </div>
    </div>
  );
}
