"use client";

import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  Users,
  Calendar,
  GraduationCap,
  Trophy,
  Globe,
  BookOpen,
  Code2,
  Infinity,
  Clock,
  Flame
} from "lucide-react";
import { LinkedinIcon, InstagramIcon } from "@/components/ui/icons";
import HeroVisual from "@/components/ui/HeroVisual";

// Metrics Stats data
const stats = [
  { value: "50+", label: "Active Members", icon: Users },
  { value: "2", label: "Events Organized", icon: Calendar },
  { value: "5+", label: "Workshops Conducted", icon: GraduationCap },
  { value: "500+", label: "Students Impacted", icon: Flame },
];

// About Section Pillars
const pillars = [
  { title: "Learn", desc: "Share knowledge", icon: BookOpen, color: "from-blue-500 to-indigo-500" },
  { title: "Build", desc: "Create solutions", icon: Code2, color: "from-purple-500 to-pink-500" },
  { title: "Connect", desc: "Grow together", icon: Users, color: "from-emerald-500 to-teal-500" },
  { title: "Lead", desc: "Make an impact", icon: Trophy, color: "from-amber-500 to-orange-500" },
];

// Upcoming Events Carousel data
const mockEvents = [
  {
    day: "01",
    month: "JUL",
    title: "Full Stack Bootcamp",
    fullName: "Full Stack Development Bootcamp",
    date: "July 2026",
    venue: "Lab 3, SRM University AP",
    gradient: "from-blue-600 via-indigo-700 to-purple-800"
  }
];

// Highlights strip stats
const highlights = [
  { value: "8", label: "Technical Domains", icon: Code2 },
  { value: "24/7", label: "Learning Culture", icon: Clock },
  { value: "∞", label: "Opportunities to Grow", icon: Infinity },
];

// Testimonials data
const testimonials = [
  {
    quote: "ACM gave me the platform to explore, learn and grow with amazing people and real-world experiences.",
    name: "Person 1",
    role: "Chair",
    initials: "P1",
    gradient: "from-blue-500 to-cyan-400"
  },
  {
    quote: "From hackathons to tech talks, every event pushes me to become a better problem solver.",
    name: "Person 2",
    role: "Vice Chair",
    initials: "P2",
    gradient: "from-purple-500 to-pink-500"
  },
  {
    quote: "The community, support and opportunities here are unmatched!",
    name: "Person 3",
    role: "Lead",
    initials: "P3",
    gradient: "from-emerald-500 to-teal-400"
  }
];

export default function HomePage() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const scrollCarousel = (direction: "left" | "right") => {
    if (carouselRef.current) {
      const { scrollLeft } = carouselRef.current;
      const scrollAmount = 340; // width of card + gap
      const newScroll = direction === "left" ? scrollLeft - scrollAmount : scrollLeft + scrollAmount;
      carouselRef.current.scrollTo({ left: newScroll, behavior: "smooth" });
    }
  };

  return (
    <div className="w-full bg-white overflow-hidden">
      
      {/* ==================== HERO SECTION ==================== */}
      <section className="relative pt-10 pb-20 sm:pb-24 lg:pt-16 lg:pb-32 bg-linear-to-b from-blue-50/40 via-transparent to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-acm-blue/10 text-acm-blue text-xs sm:text-sm font-semibold rounded-full border border-acm-blue/20">
                <span className="w-1.5 h-1.5 rounded-full bg-acm-blue animate-pulse" />
                Building the Future, Together
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-dark-text leading-[1.1]">
                Empowering Innovators.
                <br />
                <span className="text-acm-blue bg-gradient-to-r from-acm-blue to-indigo-600 bg-clip-text text-transparent">
                  Creating Impact.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-muted max-w-xl leading-relaxed">
                The ACM Student Chapter at SRM University AP is a community of passionate learners, builders and problem solvers driving innovation in computing and technology.
              </p>

              <div className="flex flex-wrap gap-4 pt-2">
                <Link
                  href="/events"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-acm-blue hover:bg-acm-blue-dark text-white font-semibold rounded-full transition-all duration-200 shadow-md hover:shadow-lg hover:scale-[1.01] active:scale-[0.99] text-sm"
                >
                  Explore Events <ArrowRight size={16} />
                </Link>
                <Link
                  href="/join"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 border border-border bg-white text-dark-text hover:bg-surface font-semibold rounded-full transition-all duration-200 text-sm hover:border-acm-blue hover:text-acm-blue"
                >
                  Join Our Community <Globe size={16} />
                </Link>
              </div>

              {/* Social Follow */}
              <div className="pt-6 flex items-center gap-4 text-sm text-muted">
                <span>Follow us on</span>
                <div className="flex gap-2">
                  {[
                    { icon: LinkedinIcon, href: "https://in.linkedin.com/company/srm-ap-acm" },
                    { icon: InstagramIcon, href: "https://www.instagram.com/acmsrmap.studentchapter/" }
                  ].map((soc, i) => {
                    const Icon = soc.icon;
                    return (
                      <a
                        key={i}
                        href={soc.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-full border border-border flex items-center justify-center text-muted hover:text-acm-blue hover:border-acm-blue transition-colors duration-200"
                      >
                        <Icon size={14} />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Visual Overlay */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <HeroVisual />
            </div>

          </div>
        </div>
      </section>

      {/* ==================== STATS ROW ==================== */}
      <section className="relative z-30 -mt-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto bg-white rounded-3xl border border-border shadow-xl shadow-slate-100/50 p-8 sm:p-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 lg:divide-x divide-border">
            {stats.map((st, i) => {
              const Icon = st.icon;
              return (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center text-center p-4 lg:px-6"
                >
                  <div className="w-10 h-10 rounded-full bg-acm-blue/10 flex items-center justify-center text-acm-blue mb-3">
                    <Icon size={18} />
                  </div>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-dark-text tracking-tight">
                    {st.value}
                  </span>
                  <span className="text-xs sm:text-sm text-muted font-medium mt-1">
                    {st.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== ABOUT SECTION ==================== */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            {/* Left Classroom Image */}
            <div className="lg:col-span-5 relative group">
              <div className="absolute -inset-2 bg-gradient-to-tr from-acm-blue/20 to-purple-500/20 rounded-3xl blur-xl opacity-70 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-border shadow-md">
                <Image
                  src="/1.jpg"
                  alt="ACM Students Learning"
                  fill
                  sizes="(max-w-768px) 100vw, 40vw"
                  unoptimized
                  className="object-cover"
                />
              </div>
            </div>

            {/* Right Information & Pillars */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-acm-blue/10 text-acm-blue text-xs font-semibold rounded-full">
                ABOUT ACM SRM AP
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-dark-text tracking-tight">
                A Community of <span className="text-acm-blue">Curious Minds</span>
              </h2>

              <p className="text-muted leading-relaxed text-base sm:text-lg">
                We are a community driven by curiosity, collaboration and the pursuit of knowledge. Through technical events, hands-on workshops and industry interactions, we empower students to learn, build and lead.
              </p>

              {/* Pillars Grid */}
              <div className="grid grid-cols-2 gap-4 pt-2">
                {pillars.map((pil, i) => {
                  const Icon = pil.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-3 p-4 rounded-2xl border border-border bg-surface hover:bg-surface-hover transition-colors duration-200"
                    >
                      <div className={`w-9 h-9 rounded-xl bg-gradient-to-tr ${pil.color} text-white flex items-center justify-center shrink-0`}>
                        <Icon size={16} />
                      </div>
                      <div>
                        <h4 className="font-display text-sm font-bold text-dark-text leading-none">
                          {pil.title}
                        </h4>
                        <p className="text-[11px] sm:text-xs text-muted mt-1 leading-none">
                          {pil.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================== UPCOMING EVENTS ==================== */}
      <section className="py-20 sm:py-24 bg-surface border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Header Row */}
          <div className="flex items-end justify-between mb-10 sm:mb-12">
            <div className="space-y-3 text-left">
              <div className="inline-flex items-center gap-2 px-3 py-1 bg-acm-blue/10 text-acm-blue text-xs font-semibold rounded-full">
                UPCOMING EVENTS
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-dark-text tracking-tight">
                Learn. Build. Connect.
              </h2>
            </div>
            
            <div className="flex items-center gap-3">
              <Link
                href="/events"
                className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-acm-blue hover:underline"
              >
                View all events <ArrowRight size={14} />
              </Link>
              <div className="flex gap-2">
                <button
                  onClick={() => scrollCarousel("left")}
                  aria-label="Scroll left"
                  className="w-9 h-9 rounded-full border border-border bg-white flex items-center justify-center text-dark-text hover:border-acm-blue hover:text-acm-blue transition-colors duration-200 shadow-xs cursor-pointer"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={() => scrollCarousel("right")}
                  aria-label="Scroll right"
                  className="w-9 h-9 rounded-full border border-border bg-white flex items-center justify-center text-dark-text hover:border-acm-blue hover:text-acm-blue transition-colors duration-200 shadow-xs cursor-pointer"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Cards Carousel Container */}
          <div
            ref={carouselRef}
            className="flex gap-6 overflow-x-auto scroll-smooth scrollbar-hide pb-4 snap-x"
            style={{ scrollbarWidth: "none" }}
          >
            {mockEvents.map((ev, i) => (
              <div
                key={i}
                className="w-[300px] sm:w-[320px] shrink-0 bg-white rounded-2xl border border-border shadow-sm hover:shadow-md transition-all duration-300 snap-start overflow-hidden flex flex-col group"
              >
                {/* Event Cover Gradient */}
                <div className={`h-36 bg-gradient-to-tr ${ev.gradient} p-5 flex flex-col justify-between text-white relative`}>
                  <div className="absolute inset-0 bg-black/10 mix-blend-overlay" />
                  <span className="text-xs uppercase tracking-widest font-bold opacity-85 z-10">
                    ACM EVENT
                  </span>
                  
                  {/* Glowing 3D card item title */}
                  <h3 className="font-display text-xl font-extrabold tracking-tight z-10 leading-tight">
                    {ev.title}
                  </h3>

                  {/* Calendar badge floating */}
                  <div className="absolute bottom-4 right-4 bg-white text-dark-text px-2.5 py-1 rounded-xl shadow-md text-center z-10">
                    <span className="block text-sm font-black leading-none">{ev.day}</span>
                    <span className="block text-[8px] font-bold text-acm-blue tracking-wide mt-0.5">{ev.month}</span>
                  </div>
                </div>

                {/* Card Content info */}
                <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-1.5 text-left">
                    <h4 className="font-display text-base font-bold text-dark-text group-hover:text-acm-blue transition-colors leading-snug">
                      {ev.fullName}
                    </h4>
                    <div className="flex items-center gap-3 text-xs text-muted font-medium">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} /> {ev.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Globe size={12} /> {ev.venue}
                      </span>
                    </div>
                  </div>

                  <a
                    href="/join"
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-acm-blue hover:text-acm-blue-dark transition-colors self-start"
                  >
                    Register Now <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {/* Small View All Link for Mobile */}
          <div className="sm:hidden mt-6 text-center">
            <Link
              href="/events"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-acm-blue"
            >
              View all events <ArrowRight size={14} />
            </Link>
          </div>

        </div>
      </section>

      {/* ==================== HIGHLIGHTS BANNER ==================== */}
      <section className="bg-[#091124] text-white py-14 overflow-hidden relative border-y border-white/5">
        <div className="absolute inset-0 bg-radial-gradient from-acm-blue/20 via-transparent to-transparent opacity-60 pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center mb-8">
            <span className="text-xs uppercase tracking-widest font-extrabold text-acm-blue">
              Our Highlights
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-0 divide-y md:divide-y-0 md:divide-x divide-white/10">
            {highlights.map((hl, i) => {
              const Icon = hl.icon;
              return (
                <div
                  key={i}
                  className="flex flex-col items-center justify-center text-center p-4 md:px-6 pt-8 md:pt-0 first:pt-0"
                >
                  <div className="w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-acm-blue-light mb-3">
                    <Icon size={16} />
                  </div>
                  <span className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                    {hl.value}
                  </span>
                  <span className="text-xs text-white/70 font-semibold mt-1">
                    {hl.label}
                  </span>
                </div>
              );
            })}
          </div>

        </div>
      </section>

      {/* ==================== TESTIMONIALS SECTION ==================== */}
      <section className="py-20 sm:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-acm-blue/10 text-acm-blue text-xs font-semibold rounded-full">
              TESTIMONIALS
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-dark-text tracking-tight">
              What Our <span className="text-acm-blue">Members Say</span>
            </h2>
          </div>

          {/* Testimonial Desktop Grid / Mobile Slider */}
          <div className="relative">
            {/* Desktop layout: Side by side */}
            <div className="hidden md:grid grid-cols-3 gap-8">
              {testimonials.map((t, idx) => (
                <div
                  key={idx}
                  className="bg-surface border border-border p-6 sm:p-8 rounded-3xl shadow-xs flex flex-col justify-between gap-6 hover:shadow-md hover:border-acm-blue/20 transition-all duration-300"
                >
                  {/* Quote content */}
                  <div className="space-y-4 text-left">
                    <span className="font-serif text-5xl text-acm-blue/20 block leading-none -mb-3">“</span>
                    <p className="text-sm sm:text-base text-muted leading-relaxed font-medium italic">
                      {t.quote}
                    </p>
                  </div>

                  {/* Profile info */}
                  <div className="flex items-center gap-3 border-t border-border pt-4 text-left">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${t.gradient} text-white font-bold flex items-center justify-center text-sm shrink-0`}>
                      {t.initials}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-dark-text leading-tight">
                        {t.name}
                      </h4>
                      <p className="text-[11px] sm:text-xs text-muted font-medium mt-0.5 leading-none">
                        {t.role}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Mobile layout: Slider with slide animations */}
            <div className="md:hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTestimonial}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.2 }}
                  className="bg-surface border border-border p-6 rounded-3xl shadow-xs flex flex-col justify-between gap-6 text-left"
                >
                  <div className="space-y-4">
                    <span className="font-serif text-5xl text-acm-blue/20 block leading-none -mb-3">“</span>
                    <p className="text-sm text-muted leading-relaxed font-medium italic">
                      {testimonials[activeTestimonial].quote}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-border pt-4">
                    <div className={`w-10 h-10 rounded-full bg-gradient-to-tr ${testimonials[activeTestimonial].gradient} text-white font-bold flex items-center justify-center text-sm shrink-0`}>
                      {testimonials[activeTestimonial].initials}
                    </div>
                    <div>
                      <h4 className="font-display text-sm font-bold text-dark-text leading-tight">
                        {testimonials[activeTestimonial].name}
                      </h4>
                      <p className="text-xs text-muted font-medium mt-0.5 leading-none">
                        {testimonials[activeTestimonial].role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Indicator slider dots */}
            <div className="flex items-center justify-center gap-2 mt-8">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveTestimonial(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`w-2 h-2 rounded-full transition-all duration-200 cursor-pointer ${
                    activeTestimonial === i
                      ? "w-6 bg-acm-blue"
                      : "bg-slate-300 hover:bg-slate-400"
                  }`}
                />
              ))}
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}
