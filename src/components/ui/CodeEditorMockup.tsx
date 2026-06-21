"use client";

export default function CodeEditorMockup() {
  const codeLines = [
    { num: 1, text: 'import { ACM } from "@srmap/chapter";', color: "text-purple-400" },
    { num: 2, text: "", color: "" },
    { num: 3, text: "const chapter = new ACM({", color: "text-blue-400" },
    { num: 4, text: '  name: "SRM University AP",', color: "text-amber-300 pl-4" },
    { num: 5, text: "  activeMembers: 50,", color: "text-amber-300 pl-4" },
    { num: 6, text: "  innovative: true,", color: "text-amber-300 pl-4" },
    { num: 7, text: "});", color: "text-blue-400" },
    { num: 8, text: "", color: "" },
    { num: 9, text: "// Empowering the next generation", color: "text-muted/60 italic" },
    { num: 10, text: "await chapter.empowerInnovators();", color: "text-emerald-400 font-semibold" },
  ];

  return (
    <div className="relative w-full max-w-[420px] rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(15,23,42,0.3)] border border-white/15 select-none bg-[#0e1b38]/50 backdrop-blur-xl font-mono text-xs sm:text-sm">
      {/* Background glow behind terminal */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-acm-blue to-purple-600 rounded-2xl blur-lg opacity-20 pointer-events-none" />

      {/* Main Container */}
      <div className="relative bg-[#091124]/65 flex flex-col h-[288px]">
        {/* Editor Title Bar */}
        <div className="relative flex items-center justify-between px-4 py-3 bg-white/5 border-b border-white/10 shrink-0">
          <div className="flex gap-2 z-10">
            <span className="w-3 h-3 rounded-full bg-[#FF5F57]" />
            <span className="w-3 h-3 rounded-full bg-[#FEBC2E]" />
            <span className="w-3 h-3 rounded-full bg-[#28C840]" />
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-xs text-slate-400/90 font-sans font-medium tracking-wide">
              chapter.ts — acm-web
            </span>
          </div>
          {/* Spacer to balance flex layout */}
          <div className="w-12 h-3" />
        </div>

        {/* Editor Body */}
        <div className="flex-1 p-5 overflow-y-auto space-y-1 text-left leading-relaxed">
          {codeLines.map((line) => (
            <div key={line.num} className="flex leading-relaxed">
              <span className="w-8 text-slate-500/70 select-none text-right pr-4 block">
                {line.num}
              </span>
              <span className={`${line.color} font-medium`}>
                {line.text}
              </span>
            </div>
          ))}
        </div>

        {/* Footer/Status Bar */}
        <div className="px-4 py-2 bg-acm-blue/50 border-t border-white/10 backdrop-blur-sm text-xs text-white/90 flex items-center justify-between font-sans shrink-0">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_8px_rgba(52,211,153,0.6)]" />
            <span className="font-semibold">UTF-8</span>
          </div>
          <span>TypeScript</span>
        </div>
      </div>
    </div>
  );
}
