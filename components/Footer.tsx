"use client";
import Image from "next/image";
import { withBasePath } from "../lib/basePath";

const regions = ["Kasargod", "Kannur", "Kozhikode", "Malappuram", "Palakkad", "Thrissur", "Coorg, KA"];

export default function Footer() {
  const year = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-nova-dark text-slate-300 overflow-hidden">
      {/* Top Gradient Accent Line */}
      <div className="h-1 w-full bg-gradient-to-r from-nova-green via-nova-lime to-nova-blue" />

      {/* Subtle Tech Grid Overlay */}
      <div className="pointer-events-none absolute inset-0 bg-tech-grid opacity-30" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-14 pb-8">
        <div className="grid md:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Brand & Social */}
          <div className="md:col-span-5">
            <div className="inline-flex items-center gap-3 bg-white rounded-2xl px-4 py-2.5 shadow-md mb-4">
              <div className="relative h-8 w-12 shrink-0">
                <Image src={withBasePath("/images/cn_logo.png")} alt="ChargeNova" fill className="object-contain" />
              </div>
              <div className="h-6 w-[1px] bg-slate-200" />
              <div>
                <p className="font-display text-base font-bold text-nova-navy leading-none">
                  CHARGE<span className="text-nova-green">NOVA</span>
                </p>
                <p className="text-[9px] font-semibold uppercase tracking-[0.18em] text-slate-500 mt-1">
                  Powering Every Journey Ahead
                </p>
              </div>
            </div>

            <p className="text-sm text-slate-400 leading-relaxed max-w-sm mb-6">
              End-to-end EV charger installation, site assessment, and maintenance for homes, apartments, offices, and
              commercial spaces across Kerala &amp; Karnataka.
            </p>

            {/* Social Media Icons */}
            <div className="flex items-center gap-3">
              <a
                href="https://instagram.com/Charg_enova"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/10 hover:border-transparent hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 text-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" />
                </svg>
              </a>
              <a
                href="https://wa.me/918921502627"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/10 hover:border-transparent hover:bg-nova-green text-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.062.522 4.004 1.447 5.699L0 24l6.395-1.681A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-5.058-1.411l-.362-.216-3.797.998 1.014-3.7-.236-.379A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
              </a>
              <a
                href="mailto:sales.chargenova@gmail.com"
                aria-label="Email"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/10 hover:border-transparent hover:bg-nova-blue text-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </a>
              <a
                href="tel:+919526669804"
                aria-label="Call Ground Operations"
                className="w-10 h-10 rounded-full bg-white/10 border border-white/10 hover:border-transparent hover:bg-nova-lime hover:text-nova-dark text-white flex items-center justify-center transition-all duration-200"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm">
              {[
                ["Home", "#home"],
                ["Our Services", "#services"],
                ["Presence", "#presence"],
                ["Sustainability", "#sustainability"],
                ["Contact", "#contact"],
              ].map(([label, href]) => (
                <li key={label}>
                  <a
                    href={href}
                    className="inline-flex items-center gap-2 text-slate-400 hover:text-nova-lime transition-colors group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-nova-green/60 group-hover:bg-nova-lime transition-colors" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Service Areas + CTA */}
          <div className="md:col-span-4">
            <h3 className="font-display font-semibold text-white text-sm uppercase tracking-wider mb-4">
              Service Regions
            </h3>
            <div className="flex flex-wrap gap-2 mb-5">
              {regions.map((region) => (
                <span
                  key={region}
                  className="text-xs font-medium px-3 py-1.5 rounded-full bg-white/[0.07] border border-white/10 text-slate-300"
                >
                  {region}
                </span>
              ))}
            </div>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 text-xs font-semibold text-nova-dark bg-nova-lime hover:bg-white px-4 py-2 rounded-full transition-colors shadow-sm"
            >
              <span>Book Site Assessment</span>
              <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {year} ChargeNova. All rights reserved.</p>
          <p className="text-nova-lime font-medium">Drive Electric. Live Sustainable.</p>
          <button
            onClick={scrollToTop}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-nova-lime bg-white/5 hover:bg-white/10 border border-white/10 px-3.5 py-1.5 rounded-full transition-colors"
          >
            <span>Top</span>
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7" />
            </svg>
          </button>
        </div>
      </div>
    </footer>
  );
}
