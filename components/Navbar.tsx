"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navLinks = [
  { href: "/", label: "Accueil" },
  { href: "/menu", label: "Menu" },
  { href: "/concept", label: "Notre Concept" },
  { href: "/galerie", label: "Galerie" },
  { href: "/reservation", label: "Réservation" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? "bg-lacquer shadow-lg shadow-black/30" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <svg width="32" height="32" viewBox="0 0 64 64" fill="none" className="text-ember">
              <path d="M32 4C28 12 20 16 20 24C20 28 22 32 26 34C24 30 24 26 28 22C30 26 30 30 28 34C32 32 36 28 36 24C36 28 38 32 36 36C40 34 44 30 44 24C44 16 36 12 32 4Z" fill="currentColor"/>
              <path d="M20 36C16 38 14 42 14 46C14 52 18 56 24 58C20 56 18 52 20 48C22 52 26 54 30 54C26 52 24 48 26 44C28 48 32 50 36 50C34 48 34 44 36 42C38 46 42 48 44 48C42 52 38 56 32 58C38 58 44 54 48 48C50 44 48 40 44 38C40 40 36 40 34 38C38 38 40 36 40 34C36 36 32 38 30 38C34 36 36 34 36 30C32 34 28 36 24 36C28 34 30 32 30 28C26 32 22 34 20 36Z" fill="currentColor" opacity="0.8"/>
            </svg>
            <div>
              <span className="font-display text-xl text-cream tracking-wide">MYŌGI</span>
              <span className="block text-[10px] uppercase tracking-[0.3em] text-muted font-body">Asian Restaurant</span>
            </div>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm text-cream/80 hover:text-ember transition-colors duration-300 tracking-wide">
                {link.label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link href="/reservation" className="hidden lg:inline-flex px-5 py-2.5 bg-ember text-cream text-sm font-medium rounded hover:bg-ember/90 transition-all duration-300">
              Réserver
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden flex flex-col gap-1.5 p-2" aria-label="Menu">
              <span className={`w-6 h-0.5 bg-cream transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`}/>
              <span className={`w-6 h-0.5 bg-cream transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`}/>
              <span className={`w-6 h-0.5 bg-cream transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`}/>
            </button>
          </div>
        </div>
      </nav>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-void/98 flex items-center justify-center animate-fade-in">
          <nav className="flex flex-col items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="text-2xl font-display text-cream hover:text-ember transition-colors">
                {link.label}
              </Link>
            ))}
            <Link href="/reservation" onClick={() => setMobileOpen(false)} className="mt-4 px-8 py-3 bg-ember text-cream rounded font-medium">
              Réserver une Table
            </Link>
          </nav>
        </div>
      )}
    </>
  );
}
