import ParticleBackground from "./ParticleBackground";

const sustainabilityPillars = [
  {
    title: "Reduce Carbon Footprint",
    desc: "Transition daily commutes and commercial fleets away from fossil fuels.",
    stat: "0g Tailpipe Emissions",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 21c0-7 4-13 14-15-1 9-6 14-14 15zm0 0l5-5" />
      </svg>
    ),
  },
  {
    title: "Support Clean Energy",
    desc: "Pair smart EV chargers with solar and grid-friendly charging schedules.",
    stat: "Solar-Ready Setup",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <circle cx="12" cy="12" r="9" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3.6 9h16.8M3.6 15h16.8M12 3a14 14 0 010 18M12 3a14 14 0 000 18"
        />
      </svg>
    ),
  },
  {
    title: "Accelerate EV Adoption",
    desc: "Make reliable charging accessible across homes, apartments, and workplaces.",
    stat: "Future-Proof Infra",
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    ),
  },
];

export default function SustainabilitySection() {
  return (
    <section
      id="sustainability"
      className="relative py-20 bg-gradient-to-br from-nova-dark via-nova-navy to-[#0A3A2B] text-white overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-50" />
      <ParticleBackground count={30} />
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-nova-lime text-xs font-bold tracking-[0.25em] uppercase mb-3">Clean Mobility Mission</p>
          <h2 className="font-display text-3xl md:text-5xl font-bold mb-4">
            Building a{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-nova-lime to-emerald-300">
              Greener Future
            </span>
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed">
            Together towards a cleaner and sustainable planet with Electric Mobility.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {sustainabilityPillars.map((pillar) => (
            <div
              key={pillar.title}
              className="group bg-white/[0.08] hover:bg-white/[0.14] border border-white/15 hover:border-nova-lime/40 rounded-3xl p-8 text-center backdrop-blur-md transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br from-nova-green/30 to-nova-blue/20 border border-nova-lime/40 text-nova-lime flex items-center justify-center mb-5 group-hover:scale-105 transition-transform shadow-lg">
                {pillar.icon}
              </div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-nova-lime bg-nova-green/20 px-3 py-1 rounded-full mb-3">
                {pillar.stat}
              </span>
              <h3 className="font-display text-xl font-bold text-white mb-2">{pillar.title}</h3>
              <p className="text-slate-300 text-sm leading-relaxed">{pillar.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
