"use client";
import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { withBasePath } from "../lib/basePath";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Presence", href: "#presence" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [active, setActive] = useState("Home");
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-md border-b border-slate-200"
          : "bg-white/95 backdrop-blur-sm border-b border-slate-200/70"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 py-2.5 flex items-center justify-between">
        {/* Brand Logo */}
        <Link href="#home" onClick={() => setActive("Home")} className="flex items-center gap-2.5">
          <div className="relative h-9 w-16 shrink-0">
            <Image
              src={withBasePath("/images/cn_logo.png")}
              alt="ChargeNova Logo"
              fill
              priority
              className="object-contain"
            />
          </div>
        </Link>

        {/* Desktop Links */}
        <ul className="hidden lg:flex items-center gap-1.5">
          {navLinks.map((link) => {
            const isActive = active === link.label;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setActive(link.label)}
                  className={`text-sm font-medium px-4 py-1.5 rounded-full transition-all duration-200 ${
                    isActive
                      ? "bg-nova-navy text-white font-semibold shadow-sm"
                      : "text-nova-navy/80 hover:text-nova-green hover:bg-nova-sky"
                  }`}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Right CTA */}
        <div className="hidden lg:flex items-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 bg-nova-green hover:bg-nova-navy text-white text-sm font-semibold py-2.5 px-5 rounded-full transition-all duration-200 shadow-md"
          >
            <span>Get a Quote</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="lg:hidden text-nova-navy p-1.5"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-200 px-6 pb-6 pt-3 shadow-lg">
          <ul className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className={`block py-2 px-4 rounded-full text-sm font-medium ${
                    active === link.label
                      ? "bg-nova-navy text-white font-semibold"
                      : "text-nova-navy/85 hover:bg-nova-sky"
                  }`}
                  onClick={() => {
                    setActive(link.label);
                    setMenuOpen(false);
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li className="pt-2">
              <a
                href="#contact"
                className="bg-nova-green text-white text-sm font-semibold py-2.5 px-6 rounded-full inline-flex items-center gap-2"
                onClick={() => setMenuOpen(false)}
              >
                Get a Quote →
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
