"use client";

import Link from "next/link";
import Image from "next/image";
import { LinkedinIcon, InstagramIcon } from "@/components/ui/icons";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/events", label: "Events" },
  { href: "/blog", label: "Blogs" },
  { href: "/team", label: "Core Team" },
  { href: "/gallery", label: "Gallery" },
  { href: "/resources", label: "Resources" },
];

const domains = [
  { label: "Web Development" },
  { label: "App Development" },
  { label: "AI/ML" },
  { label: "Cyber Security" },
  { label: "UI/UX Design" },
  { label: "Competitive Programming" },
];

const connectLinks = [
  { href: "/join", label: "Join Us" },
  { href: "/contact", label: "Contact Us" },
  { href: "#faqs", label: "FAQs" },
];

const socialLinks = [
  { href: "https://in.linkedin.com/company/srm-ap-acm", icon: LinkedinIcon, label: "LinkedIn" },
  { href: "https://www.instagram.com/acmsrmap.studentchapter/", icon: InstagramIcon, label: "Instagram" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-border py-16 text-dark-text">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-12 mb-12">
          
          {/* Column 1: Brand Info & Socials */}
          <div className="lg:col-span-4 space-y-5">
            <Link href="/" className="flex items-center gap-3">
              <Image
                src="/acm-logo.png"
                alt="ACM Logo"
                width={36}
                height={36}
                unoptimized
              />
              <div className="flex flex-col">
                <span className="font-display text-xs sm:text-sm font-bold text-dark-text tracking-tight leading-none">
                  ACM
                </span>
                <span className="text-[9px] sm:text-xs text-muted font-medium mt-0.5">
                  SRM University AP
                </span>
              </div>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Accelerating innovation in computing by building a community of learners, builders and leaders.
            </p>
            <div className="flex gap-2">
              {socialLinks.map((social) => {
                const Icon = social.icon;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 flex items-center justify-center rounded-lg border border-border text-muted hover:border-acm-blue hover:text-acm-blue hover:bg-acm-blue/5 transition-all duration-200"
                  >
                    <Icon size={16} />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-dark-text mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-acm-blue transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Domains */}
          <div className="lg:col-span-3">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-dark-text mb-4">
              Domains
            </h4>
            <ul className="space-y-2.5">
              {domains.map((dom) => (
                <li key={dom.label} className="text-sm text-muted">
                  {dom.label}
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Connect */}
          <div className="lg:col-span-2">
            <h4 className="font-display text-sm font-bold uppercase tracking-wider text-dark-text mb-4">
              Connect
            </h4>
            <ul className="space-y-2.5">
              {connectLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted hover:text-acm-blue transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted text-center sm:text-left">
            © {new Date().getFullYear()} ACM, SRM University AP. All rights reserved.
          </p>
          <div className="flex items-center gap-1.5 text-xs text-muted">
            <span>A collegiate chapter of</span>
            <a
              href="https://www.acm.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-acm-blue hover:underline font-semibold"
            >
              Association for Computing Machinery
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
