"use client";
import { useState } from "react";

const services = [
  {
    title: "Home EV Charger Installation",
    description:
      "Safe, neat wall-box installation for independent houses and villas with proper earthing and MCB protection.",
    category: "Residential",
  },
  {
    title: "Apartment & Society Installations",
    description:
      "Dedicated and shared EV charging setups for multi-story apartments with smart metering and load management.",
    category: "Residential",
  },
  {
    title: "Commercial Charging Stations",
    description: "High-visibility AC & DC charging stations for malls, hotels, restaurants, and retail parking hubs.",
    category: "Commercial",
  },
  {
    title: "Multiple Charger Solutions (for larger spaces)",
    description:
      "Scalable multi-bay charging infrastructure engineered for larger parking spaces, campuses, and EV fleets.",
    category: "Commercial",
  },
  {
    title: "Charger Maintenance & Support",
    description: "Preventive health checks, firmware/hardware troubleshooting, and responsive local technical support.",
    category: "Support",
  },
  {
    title: "Site Assessment & Consultation",
    description:
      "On-site electrical load audit, cabling route planning, and tailored charger recommendations before you buy.",
    category: "Support",
  },
];

const categories = ["All", "Residential", "Commercial", "Support"] as const;

const propertyTypes = [
  {
    title: "Homes",
    subtitle: "Private driveways & garages",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
        />
      </svg>
    ),
  },
  {
    title: "Apartments",
    subtitle: "Residential societies & complexes",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
        />
      </svg>
    ),
  },
  {
    title: "Offices",
    subtitle: "Workplaces & corporate campuses",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    title: "Commercial Spaces",
    subtitle: "Malls, hotels & public hubs",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export default function ServicesSection() {
  const [filter, setFilter] = useState<(typeof categories)[number]>("All");

  const visibleServices = filter === "All" ? services : services.filter((s) => s.category === filter);

  return (
    <section id="services" className="py-20 bg-nova-sky bg-light-grid">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-10">
          <p className="text-nova-green text-xs font-bold tracking-[0.25em] uppercase mb-2.5">Our Services</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-nova-navy mb-4">
            Comprehensive EV Charger Installation Services
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            From single-home wallboxes to large multi-charger commercial networks, we handle assessment, installation,
            and long-term support.
          </p>
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`text-xs sm:text-sm font-semibold px-5 py-2 rounded-full transition-all duration-200 ${
                filter === cat
                  ? "bg-nova-navy text-white shadow-md"
                  : "bg-white text-nova-navy/80 border border-slate-200 hover:border-nova-green hover:text-nova-green"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-14">
          {visibleServices.map((service) => (
            <div
              key={service.title}
              className="group relative bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between overflow-hidden"
            >
              {/* Top Gradient Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-nova-green via-nova-lime to-nova-blue opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-nova-green/15 to-nova-blue/15 text-nova-green flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-nova-sky text-nova-navy border border-slate-200/70">
                    {service.category}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-nova-navy mb-2.5 group-hover:text-nova-blue transition-colors">
                  {service.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{service.description}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <a
                  href="#contact"
                  className="text-sm font-semibold text-nova-blue hover:text-nova-green inline-flex items-center gap-1.5 transition-colors"
                >
                  <span>Request this service</span>
                  <span aria-hidden="true" className="group-hover:translate-x-1 transition-transform">
                    →
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Property Types Banner */}
        <div className="bg-gradient-to-br from-nova-dark via-nova-navy to-[#0D3B5E] rounded-3xl p-8 md:p-10 text-white shadow-2xl border border-white/10">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-7">
            {propertyTypes.map((prop) => (
              <div
                key={prop.title}
                className="bg-white/10 hover:bg-white/15 border border-white/15 rounded-2xl p-5 flex items-center gap-4 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-nova-green/20 text-nova-lime flex items-center justify-center shrink-0">
                  {prop.icon}
                </div>
                <div>
                  <h4 className="font-display font-bold text-base text-white">{prop.title}</h4>
                  <p className="text-xs text-slate-300 mt-0.5">{prop.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 bg-gradient-to-r from-nova-green via-nova-lime to-emerald-400 text-nova-dark rounded-2xl px-6 py-4 shadow-lg">
            <p className="font-display font-bold text-base md:text-lg text-center sm:text-left">
              From homes to large communities, we&apos;ve got you covered!
            </p>
            <a
              href="#contact"
              className="bg-nova-navy hover:bg-nova-dark text-white text-sm font-semibold py-2.5 px-6 rounded-full shrink-0 transition-colors shadow"
            >
              Book Site Assessment →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
