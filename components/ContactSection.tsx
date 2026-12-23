"use client";
import { useState } from "react";

const WHATSAPP_NUMBER = "918921502627";
const DISPLAY_WHATSAPP = "+91 89215 02627";
const BUSINESS_EMAIL = "sales.chargenova@gmail.com";
const GROUND_OPS_CONTACT = "Adarsh – +91 95266 69804";
const INSTAGRAM_HANDLE = "@Charg_enova";

const chargerTiers = ["3.3 kW", "7.4 kW AC", "22 kW AC", "DC Fast", "Not Sure"] as const;

export default function ContactSection() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "",
    serviceType: "",
    chargerPower: "7.4 kW AC",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [phoneError, setPhoneError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    if (name === "phone") {
      const digitsOnly = value.replace(/\D/g, "").slice(0, 10);
      setForm({ ...form, phone: digitsOnly });
      if (phoneError && digitsOnly.length === 10) {
        setPhoneError("");
      }
      return;
    }
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{10}$/.test(form.phone)) {
      setPhoneError("Please enter a valid 10-digit mobile number.");
      return;
    }
    setPhoneError("");
    setSubmitted(true);
  };

  const requestSummary = `Hi ChargeNova! I'd like to know more about EV charger installation.\nName: ${form.name || "-"}\nPhone: ${form.phone || "-"}\nEmail: ${form.email || "-"}\nCity: ${form.city || "-"}\nService: ${form.serviceType || "-"}\nCharger Capacity: ${form.chargerPower}\nDetails: ${form.message || "-"}`;

  const prefilledWhatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(requestSummary)}`;

  const prefilledMailtoUrl = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(
    `EV Charger Installation Request - ${form.name || "ChargeNova"}`,
  )}&body=${encodeURIComponent(requestSummary)}`;

  return (
    <section id="contact" className="py-20 bg-nova-sky bg-light-grid">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-nova-green text-xs font-bold tracking-[0.25em] uppercase mb-2.5">
            For Consultations &amp; Installations
          </p>
          <h2 className="font-display text-3xl md:text-5xl font-bold text-nova-navy mb-4">Get in Touch</h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Ready to install an EV charger at your home, apartment, or commercial space? Submit your details or reach us
            directly on WhatsApp.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-10">
          {/* Left: Direct Contacts */}
          <div className="lg:col-span-5 space-y-4">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                "Hi ChargeNova! I'd like to know more about EV charger installation.",
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 bg-gradient-to-r from-nova-green to-emerald-600 hover:from-nova-navy hover:to-nova-navy text-white rounded-2xl p-5 shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.062.522 4.004 1.447 5.699L0 24l6.395-1.681A11.942 11.942 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.794 9.794 0 01-5.058-1.411l-.362-.216-3.797.998 1.014-3.7-.236-.379A9.818 9.818 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-white/85 font-semibold">WhatsApp Direct</p>
                <p className="font-display text-xl font-bold">{DISPLAY_WHATSAPP}</p>
              </div>
              <span className="ml-auto text-lg">→</span>
            </a>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-nova-green/60 transition-colors flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-nova-sky text-nova-blue flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-nova-green mb-0.5">Email Us</p>
                <a
                  href={`mailto:${BUSINESS_EMAIL}`}
                  className="font-semibold text-nova-navy hover:text-nova-blue transition-colors"
                >
                  {BUSINESS_EMAIL}
                </a>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-nova-green/60 transition-colors flex items-center gap-4">
              <div className="w-11 h-11 rounded-full bg-nova-sky text-nova-navy flex items-center justify-center shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
                  />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-nova-green mb-0.5">Ground Operations</p>
                <a
                  href="tel:+919526669804"
                  className="font-semibold text-nova-navy hover:text-nova-blue transition-colors"
                >
                  {GROUND_OPS_CONTACT}
                </a>
              </div>
            </div>

            <a
              href="https://instagram.com/Charg_enova"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white rounded-2xl p-5 border border-slate-200/80 shadow-sm hover:border-pink-400/70 transition-colors flex items-center gap-4 group"
            >
              <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-amber-500 via-pink-500 to-purple-600 text-white flex items-center justify-center shrink-0 shadow-sm">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.9" viewBox="0 0 24 24">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" strokeLinecap="round" />
                </svg>
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-nova-green mb-0.5">
                  Follow Us on Instagram
                </p>
                <span className="font-semibold text-nova-navy group-hover:text-pink-600 transition-colors">
                  {INSTAGRAM_HANDLE}
                </span>
              </div>
              <span className="ml-auto text-slate-400 group-hover:text-pink-600 transition-colors">→</span>
            </a>

            <div className="bg-gradient-to-r from-nova-green via-nova-lime to-emerald-400 text-nova-dark rounded-2xl p-5 text-center shadow-md">
              <p className="font-display font-bold text-lg">Let&apos;s Power a Greener Tomorrow Together!</p>
            </div>
          </div>

          {/* Right: Consultation Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-8 border border-slate-200/80 shadow-xl">
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-nova-green/15 text-nova-green flex items-center justify-center mb-5">
                  <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl font-bold text-nova-navy mb-2">
                  How would you like to send your request?
                </h3>
                <p className="text-slate-600 max-w-md mb-6">
                  Thank you, <span className="font-semibold text-nova-navy">{form.name}</span>. Choose WhatsApp or Email
                  below to send your pre-filled details directly to our team.
                </p>
                <div className="flex flex-wrap gap-3 justify-center">
                  <a
                    href={prefilledWhatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-nova-green hover:bg-nova-navy text-white font-semibold py-3 px-6 rounded-full transition-colors shadow-md"
                  >
                    Send via WhatsApp →
                  </a>
                  <a
                    href={prefilledMailtoUrl}
                    className="bg-nova-blue hover:bg-nova-navy text-white font-semibold py-3 px-6 rounded-full transition-colors shadow-md"
                  >
                    Send via Email →
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="border border-slate-300 text-nova-navy font-semibold py-3 px-6 rounded-full hover:bg-slate-50 transition-colors"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="font-display text-2xl font-bold text-nova-navy mb-1">
                  Request an EV Charger Installation
                </h3>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-nova-green"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">
                      Phone / WhatsApp (10 digits) *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      inputMode="numeric"
                      pattern="\d{10}"
                      maxLength={10}
                      required
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="9876543210"
                      className={`w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 ${
                        phoneError ? "border-red-500 focus:ring-red-400" : "border-slate-200 focus:ring-nova-green"
                      }`}
                    />
                    {phoneError && <p className="text-xs text-red-600 mt-1 font-medium">{phoneError}</p>}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@example.com"
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-nova-green"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1.5">City / Region *</label>
                    <select
                      name="city"
                      required
                      value={form.city}
                      onChange={handleChange}
                      className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-nova-green"
                    >
                      <option value="">Select location…</option>
                      <option>Kannur</option>
                      <option>Kozhikode</option>
                      <option>Malappuram</option>
                      <option>Kasargod</option>
                      <option>Thrissur</option>
                      <option>Palakkad</option>
                      <option>Coorg, Karnataka</option>
                      <option>Other</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Installation / Service Type *
                  </label>
                  <select
                    name="serviceType"
                    required
                    value={form.serviceType}
                    onChange={handleChange}
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-nova-green"
                  >
                    <option value="">Select service…</option>
                    <option>Home EV Charger Installation</option>
                    <option>Apartment &amp; Society Installation</option>
                    <option>Office / Workplace Charging</option>
                    <option>Commercial Charging Station</option>
                    <option>Multiple Charger Solutions</option>
                    <option>Charger Maintenance &amp; Support</option>
                    <option>Site Assessment &amp; Consultation</option>
                  </select>
                </div>

                {/* Quick-Select Charger Capacity Chips */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Charger Capacity</label>
                  <div className="flex flex-wrap gap-2">
                    {chargerTiers.map((tier) => (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setForm({ ...form, chargerPower: tier })}
                        className={`text-xs font-semibold px-3.5 py-2 rounded-full border transition-all ${
                          form.chargerPower === tier
                            ? "bg-nova-navy text-white border-nova-navy shadow-sm"
                            : "bg-nova-sky text-nova-navy border-slate-200 hover:border-nova-green"
                        }`}
                      >
                        {tier}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">
                    Details (Vehicle, Charger Count, Notes)
                  </label>
                  <textarea
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us about your property, EV model, or number of chargers needed…"
                    className="w-full border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-nova-green resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-nova-navy to-nova-blue hover:from-nova-green hover:to-nova-lime hover:text-nova-dark text-white font-semibold py-4 rounded-xl transition-all shadow-md"
                >
                  Send Request →
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
