import Image from "next/image";
import { withBasePath } from "../lib/basePath";
import ParticleBackground from "./ParticleBackground";

const pillars = [
  {
    title: "Quality Installation",
    desc: "Certified technicians & neat cabling",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
        />
      </svg>
    ),
  },
  {
    title: "Reliable Support",
    desc: "Dedicated local ground operations",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M9.172 9.172L5.636 5.636m3.536 9.192l-3.536 3.536M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-5 0a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    ),
  },
  {
    title: "Greener Tomorrow",
    desc: "Clean mobility for every journey",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 21c0-7 4-13 14-15-1 9-6 14-14 15zm0 0l5-5" />
      </svg>
    ),
  },
];

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-nova-dark via-nova-navy to-[#0B395B] text-white pt-28 pb-24 md:pt-32 md:pb-28"
    >
      {/* Subtle Tech Grid, Auto-Moving Particles & Ambient Glows */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-70" />
      <ParticleBackground count={45} />
      <div className="pointer-events-none absolute -top-28 -left-24 w-[28rem] h-[28rem] rounded-full bg-nova-green/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-nova-blue/25 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-12 items-center">
        {/* Left: Copy & Pillars */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2.5 bg-white/10 border border-nova-lime/30 rounded-full px-4 py-1.5 mb-6 backdrop-blur-md shadow-sm">
            <span className="w-2 h-2 rounded-full bg-nova-lime animate-pulse" />
            <span className="text-xs font-semibold tracking-[0.22em] uppercase text-nova-lime">
              Powering Every Journey Ahead
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.6rem] font-bold leading-[1.06] tracking-tight mb-5">
            Your Trusted Partner for{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-nova-lime via-nova-green to-cyan-300">
              EV Charging Solutions
            </span>
          </h1>

          <p className="text-lg text-slate-200 max-w-2xl leading-relaxed mb-8">
            <strong className="text-white font-semibold">Drive Electric. Live Sustainable.</strong> End-to-end EV
            charger installation, site assessment, and support for homes, apartments, offices, and commercial spaces
            across Kerala &amp; Karnataka.
          </p>

          {/* 3 Brochure Pillars */}
          <div className="grid sm:grid-cols-3 gap-4 mb-9">
            {pillars.map((item) => (
              <div
                key={item.title}
                className="group bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 hover:border-nova-lime/40 rounded-2xl p-4 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-nova-green/30 to-nova-blue/30 text-nova-lime flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
                  {item.icon}
                </div>
                <p className="font-semibold text-sm text-white">{item.title}</p>
                <p className="text-xs text-slate-300 mt-1 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2.5 bg-gradient-to-r from-nova-green to-nova-lime text-nova-dark font-bold py-3.5 px-7 rounded-full transition-all duration-300 shadow-lg shadow-nova-green/30 hover:shadow-nova-lime/40 hover:-translate-y-0.5"
            >
              <span>Request Installation</span>
              <span aria-hidden="true">→</span>
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 border border-white/30 hover:border-nova-lime/60 hover:bg-white/10 text-white font-semibold py-3.5 px-7 rounded-full transition-all duration-300"
            >
              <span>Explore Services</span>
            </a>
          </div>
        </div>

        {/* Right: Branded EV Charger Card */}
        <div className="lg:col-span-5 relative">
          {/* Floating Badge */}
          <div className="hidden sm:inline-flex items-center gap-2 absolute -top-4 right-6 z-20 bg-nova-lime text-nova-dark text-xs font-bold px-3.5 py-1.5 rounded-full shadow-lg">
            <span className="w-2 h-2 rounded-full bg-nova-dark animate-ping" />
            <span>Site Assessment Available</span>
          </div>

          <div className="relative bg-white/10 border border-white/20 rounded-3xl p-6 sm:p-7 backdrop-blur-xl shadow-2xl">
            <div className="relative overflow-hidden bg-gradient-to-b from-white via-white to-nova-sky rounded-2xl px-4 py-3 mb-4 flex flex-col items-center justify-center gap-1.5 shadow-inner border border-white/80">
              <div className="relative w-44 h-20">
                <Image
                  src={withBasePath("/images/cn_logo.png")}
                  alt="ChargeNova Emblem"
                  fill
                  className="object-contain"
                />
              </div>
              <div className="relative w-full max-w-[340px] h-14 sm:h-16">
                <Image
                  src={withBasePath("/images/chargenova-wordmark.png")}
                  alt="ChargeNova - Powering Every Journey Ahead"
                  fill
                  className="object-contain"
                />
              </div>
              <span className="mt-1 inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.22em] uppercase text-nova-navy/80 bg-nova-navy/5 px-3 py-1 rounded-full border border-nova-navy/10">
                <span className="w-1.5 h-1.5 rounded-full bg-nova-green" />
                EV Infrastructure · Kerala &amp; Karnataka
              </span>
            </div>

            {/* Stylized EV Charger Illustration + Power Tiers */}
            <div className="bg-nova-dark/80 border border-white/10 rounded-2xl p-5 flex items-center gap-5 mb-5">
              <div className="w-16 h-24 rounded-xl bg-gradient-to-b from-slate-100 to-slate-300 p-2 flex flex-col items-center justify-between shrink-0 shadow-lg">
                <span className="text-[10px] font-extrabold text-nova-navy tracking-tight">CN</span>
                <div className="w-2 h-10 rounded-full bg-nova-lime shadow-[0_0_14px_#68DF2B] animate-pulse" />
                <span className="w-4 h-1 rounded-full bg-nova-navy/40" />
              </div>
              <div className="flex-1">
                <p className="text-[11px] uppercase tracking-widest text-nova-lime font-semibold mb-1">
                  Complete Turnkey Setup
                </p>
                <p className="font-display text-lg font-semibold text-white leading-snug">
                  From Homes to Large Communities
                </p>
                <div className="flex flex-wrap gap-1.5 mt-2.5">
                  {["7.4 kW AC", "22 kW AC", "DC Fast"].map((tier) => (
                    <span
                      key={tier}
                      className="text-[10px] font-semibold px-2.5 py-0.5 rounded-full bg-white/10 border border-white/15 text-slate-200"
                    >
                      {tier}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Contact Strip */}
            <div className="flex items-center justify-between text-xs text-slate-200 border-t border-white/15 pt-4">
              <span className="text-slate-300">WhatsApp Support</span>
              <a
                href="https://wa.me/918921502627"
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-nova-lime hover:underline inline-flex items-center gap-1"
              >
                <span>+91 89215 02627</span>
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Curved Divider */}
      <div className="absolute bottom-0 left-0 right-0 leading-none pointer-events-none">
        <svg viewBox="0 0 1440 70" preserveAspectRatio="none" className="w-full h-10 md:h-14">
          <path d="M0,20 Q720,75 1440,20 L1440,70 L0,70 Z" fill="#F3F8FC" />
        </svg>
      </div>
    </section>
  );
}
