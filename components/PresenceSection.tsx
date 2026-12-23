"use client";
import { useState } from "react";
import Image from "next/image";
import { withBasePath } from "../lib/basePath";

const locations = [
  { name: "Kasargod", region: "North Kerala", left: "12%", top: "8%" },
  { name: "Kannur", region: "North Kerala", left: "22%", top: "17%" },
  { name: "Coorg, Karnataka", region: "Kodagu Region", left: "37%", top: "14%" },
  { name: "Kozhikode", region: "Malabar", left: "31%", top: "28%" },
  { name: "Malappuram", region: "Malabar", left: "40%", top: "36%" },
  { name: "Palakkad", region: "Central Kerala", left: "56%", top: "42%" },
  { name: "Thrissur", region: "Central Kerala", left: "47%", top: "48%" },
];

export default function PresenceSection() {
  const [selected, setSelected] = useState(locations[1]!);

  return (
    <section id="presence" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          {/* Left: Interactive Kerala Map Card */}
          <div className="lg:col-span-5">
            <div className="relative bg-gradient-to-br from-sky-100 via-nova-sky to-emerald-50 rounded-3xl p-7 border border-slate-200 shadow-xl overflow-hidden">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-nova-navy bg-white px-3.5 py-1.5 rounded-full shadow-sm">
                  Kerala &amp; Karnataka
                </span>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-nova-green bg-white px-3 py-1.5 rounded-full shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-nova-green animate-pulse" />
                  {selected.name}
                </span>
              </div>

              {/* Kerala Map Image + Interactive Pins */}
              <div className="relative w-full max-w-[260px] aspect-[2/3] mx-auto">
                <Image
                  src={withBasePath("/images/kerala.png")}
                  alt="ChargeNova Presence Across Kerala and Karnataka"
                  fill
                  className="object-contain drop-shadow-md"
                />

                {locations.map((pin) => {
                  const isActive = selected.name === pin.name;
                  return (
                    <button
                      key={pin.name}
                      type="button"
                      onClick={() => setSelected(pin)}
                      aria-label={pin.name}
                      style={{ left: pin.left, top: pin.top }}
                      className="absolute -translate-x-1/2 -translate-y-full group focus:outline-none z-10"
                    >
                      {isActive && (
                        <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-nova-navy/20 animate-ping" />
                      )}
                      <svg
                        className={`relative transition-transform duration-200 drop-shadow ${
                          isActive ? "w-7 h-7 scale-110" : "w-5 h-5 group-hover:scale-110"
                        }`}
                        viewBox="0 0 24 30"
                        fill="none"
                      >
                        <path
                          d="M12 1C6.48 1 2 5.48 2 11c0 6.8 10 18 10 18s10-11.2 10-18c0-5.52-4.48-10-10-10z"
                          fill="#0B2545"
                          stroke="#FFFFFF"
                          strokeWidth="1.8"
                        />
                        <circle cx="12" cy="11" r="3.8" fill={isActive ? "#68DF2B" : "#FFFFFF"} />
                      </svg>
                      {isActive && (
                        <span className="absolute left-7 top-0.5 whitespace-nowrap bg-nova-navy text-white text-[10px] font-semibold px-2.5 py-1 rounded-full shadow-md">
                          {pin.name}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-4 bg-nova-navy text-white rounded-2xl px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <p className="font-display font-bold text-base">Local Support. Wider Reach.</p>
                  <p className="text-xs text-slate-300 mt-0.5">
                    Active team in <span className="text-nova-lime font-semibold">{selected.name}</span> (
                    {selected.region})
                  </p>
                </div>
                <span className="text-xs font-bold bg-nova-green/20 text-nova-lime px-3 py-1 rounded-full shrink-0">
                  7 Regions
                </span>
              </div>
            </div>
          </div>

          {/* Right: Locations List */}
          <div className="lg:col-span-7">
            <p className="text-nova-green text-xs font-bold tracking-[0.25em] uppercase mb-2.5">Service Areas</p>
            <h2 className="font-display text-3xl md:text-5xl font-bold text-nova-navy mb-4">
              Our Presence Across Kerala &amp; Karnataka
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              Click any city below to inspect coverage. Our on-ground installation and maintenance teams ensure rapid
              site visits and dependable local support.
            </p>

            <div className="grid sm:grid-cols-2 gap-3.5 mb-8">
              {locations.map((loc) => {
                const isActive = selected.name === loc.name;
                return (
                  <button
                    key={loc.name}
                    type="button"
                    onClick={() => setSelected(loc)}
                    className={`text-left flex items-center gap-3.5 rounded-xl px-4 py-3.5 border transition-all duration-200 ${
                      isActive
                        ? "bg-nova-navy text-white border-nova-navy shadow-md"
                        : "bg-nova-sky text-nova-navy border-slate-200/80 hover:border-nova-green"
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
                        isActive ? "bg-nova-lime text-nova-dark" : "bg-nova-navy text-nova-lime"
                      }`}
                    >
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5A2.5 2.5 0 1112 6.5a2.5 2.5 0 010 5z" />
                      </svg>
                    </div>
                    <div>
                      <p className="font-display font-bold">{loc.name}</p>
                      <p className={`text-xs ${isActive ? "text-slate-300" : "text-slate-500"}`}>{loc.region}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 bg-gradient-to-r from-nova-navy to-nova-blue hover:from-nova-green hover:to-nova-lime hover:text-nova-dark text-white text-sm font-semibold py-3.5 px-7 rounded-full transition-all shadow-md"
            >
              <span>Schedule a Site Visit in {selected.name}</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
