"use client";

import CodeEditorMockup from "./CodeEditorMockup";
import AcmPrism from "./AcmPrism";

export default function HeroVisual() {
  return (
    <div className="relative w-full max-w-lg lg:max-w-2xl aspect-video lg:aspect-auto h-[380px] sm:h-[420px] flex items-center justify-center lg:justify-end select-none">
      {/* Decorative blurred backgrounds */}
      <div className="absolute top-10 left-10 w-48 h-48 bg-acm-blue/15 rounded-full blur-[60px] animate-pulse-slow" />
      <div className="absolute bottom-5 right-20 w-64 h-64 bg-purple-500/10 rounded-full blur-[80px] animate-pulse-slow" />

      {/* Overlapping code terminal */}
      <div className="absolute left-4 sm:left-12 lg:left-0 top-12 z-10 hover:scale-[1.01] transition-transform duration-300">
        <CodeEditorMockup />
      </div>

      {/* Overlapping floating crystal prism */}
      <div className="absolute right-0 sm:right-6 lg:-right-8 -bottom-4 z-20 hover:scale-105 transition-transform duration-300">
        <AcmPrism />
      </div>
    </div>
  );
}
