"use client";


export default function AcmPrism() {
  return (
    <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center pointer-events-none select-none">
      {/* Background glow sphere */}
      <div className="absolute w-56 h-56 bg-gradient-to-tr from-acm-blue to-violet-500 rounded-full blur-[64px] opacity-40 animate-pulse-slow" />

      {/* Floating 3D Crystal Prism */}
      <div className="relative animate-float flex items-center justify-center w-full h-full">
        {/* Crystal Body */}
        <div 
          className="absolute w-44 h-52 bg-white/10 backdrop-blur-md border border-white/30 shadow-2xl flex items-center justify-center group"
          style={{
            clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
            boxShadow: "inset 0 0 20px rgba(255,255,255,0.4), 0 20px 50px rgba(37,99,235,0.3)"
          }}
        >
          {/* Internal refracting lines */}
          <div className="absolute inset-0 bg-gradient-to-tr from-acm-blue/30 via-transparent to-white/40 mix-blend-overlay" />
          
          <div 
            className="absolute top-0 left-0 w-full h-full border-t border-l border-white/40"
            style={{ clipPath: "polygon(50% 0%, 0% 25%, 50% 50%)" }}
          />
          <div 
            className="absolute top-0 right-0 w-full h-full border-t border-r border-white/40"
            style={{ clipPath: "polygon(50% 0%, 100% 25%, 50% 50%)" }}
          />
          <div 
            className="absolute bottom-0 left-0 w-full h-full border-b border-l border-white/30"
            style={{ clipPath: "polygon(50% 100%, 0% 75%, 50% 50%)" }}
          />
          <div 
            className="absolute bottom-0 right-0 w-full h-full border-b border-r border-white/30"
            style={{ clipPath: "polygon(50% 100%, 100% 75%, 50% 50%)" }}
          />

          {/* Logo brand label inside */}
          <div className="relative font-display text-4xl sm:text-5xl font-extrabold text-white tracking-tight drop-shadow-[0_2px_8px_rgba(37,99,235,0.6)]">
            acm
          </div>
        </div>

        {/* Outer outline contour overlay */}
        <svg 
          className="absolute w-44 h-52 pointer-events-none z-30" 
          viewBox="0 0 176 208"
        >
          <polygon 
            points="88,1 175,52.5 175,155.5 88,207 1,155.5 1,52.5" 
            fill="none" 
            stroke="rgba(255, 255, 255, 0.45)" 
            strokeWidth="1.5" 
          />
        </svg>

        {/* Floating decorative light particles */}
        <div className="absolute top-4 left-6 w-3 h-3 bg-acm-blue-light/60 rounded-full blur-[1px] animate-float-delayed" />
        <div className="absolute bottom-10 right-4 w-4 h-4 bg-violet-400/50 rounded-full blur-[2px] animate-float" />
        <div className="absolute top-1/2 -right-8 w-2 h-2 bg-white/70 rounded-full animate-pulse-slow" />
      </div>
    </div>
  );
}
