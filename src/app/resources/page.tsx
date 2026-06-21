"use client";

import { BookOpen, FileText, Code2, ArrowUpRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";

const resources = [
  {
    category: "Development",
    items: [
      {
        title: "Full-Stack Web Path",
        desc: "A comprehensive roadmap from HTML/CSS basics to advanced React, Next.js, and databases.",
        icon: Code2,
        link: "https://roadmap.sh/full-stack",
      },
      {
        title: "Tailwind CSS Cheat Sheet",
        desc: "Interactive reference for classes, responsive design classes, and configuration styles.",
        icon: FileText,
        link: "https://nerdcave.com/tailwind-cheat-sheet",
      },
    ],
  },
  {
    category: "Academic & Research",
    items: [
      {
        title: "ACM Digital Library",
        desc: "Access to computer science journals, conference proceedings, articles, and research publications.",
        icon: BookOpen,
        link: "https://dl.acm.org",
      },
      {
        title: "Research Opportunities Guide",
        desc: "Slide deck and study materials from the ACM India ROCS conference held at SRM University AP.",
        icon: FileText,
        link: "https://events.srmap.edu.in",
      },
    ],
  },
  {
    category: "Competitive Programming",
    items: [
      {
        title: "CP Handbook & Algorithms",
        desc: "The definitive guide to data structures, search algorithms, graph theory, and dynamic programming.",
        icon: BookOpen,
        link: "https://cses.fi/book/book.pdf",
      },
      {
        title: "Problem Solving Lab Exercises",
        desc: "Curated list of practice problems across LeetCode, Codeforces, and HackerRank curated by ACM Foundry.",
        icon: Code2,
        link: "https://github.com",
      },
    ],
  },
];

export default function ResourcesPage() {
  return (
    <div className="py-12 sm:py-16 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Learning Resources"
          subtitle="Curated roadmaps, handbooks, repositories, and documentation files to help you excel in software development and computing."
          center
        />

        <div className="mt-12 space-y-12">
          {resources.map((sec, idx) => (
            <div key={idx} className="space-y-4">
              <h3 className="font-display text-lg font-bold text-dark-text tracking-wide border-b border-border pb-2">
                {sec.category}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {sec.items.map((item, itemIdx) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={itemIdx}
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-4 p-5 rounded-2xl border border-border bg-surface hover:bg-surface-hover hover:border-acm-blue hover:shadow-sm transition-all duration-200 group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-acm-blue/10 flex items-center justify-center text-acm-blue shrink-0">
                        <Icon size={20} />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h4 className="font-display text-sm font-bold text-dark-text group-hover:text-acm-blue flex items-center gap-1 transition-colors">
                          {item.title}
                          <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                        </h4>
                        <p className="text-xs sm:text-sm text-muted leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
