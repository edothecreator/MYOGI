"use client";

import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-cover bg-center bg-no-repeat" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=1920&q=80')" }}>
        <div className="absolute inset-0 bg-void/85" />
      </div>

      {/* Decorative character */}
      <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[400px] md:text-[600px] font-display text-cream opacity-[0.03] select-none pointer-events-none animate-fade-in" aria-hidden="true">食</span>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-ember/90 rounded-full mb-8 animate-slide-up" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
          <span className="text-sm">🌙</span>
          <span className="text-xs text-cream font-medium tracking-wide">Ouvert jusqu&apos;à 02h00</span>
        </div>

        <h1 className="font-display text-4xl sm:text-5xl md:text-7xl lg:text-[88px] text-cream leading-tight tracking-[0.02em] animate-slide-up" style={{ animationDelay: "0.5s", animationFillMode: "both" }}>
          Une Immersion au Cœur de l&apos;Asie
        </h1>

        <p className="mt-6 text-sm sm:text-base uppercase tracking-[0.2em] text-ember font-body animate-slide-up" style={{ animationDelay: "0.8s", animationFillMode: "both" }}>
          Cuisine Japonaise · Thaïlandaise · Fusion
        </p>

        <p className="mt-4 text-sm text-muted font-body animate-slide-up" style={{ animationDelay: "1s", animationFillMode: "both" }}>
          Ouvert tous les jours · 12h00 — 02h00 · Marrakech
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: "1.1s", animationFillMode: "both" }}>
          <Link href="/menu" className="px-8 py-3.5 bg-ember text-cream font-medium rounded hover:bg-ember/90 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ember/20">
            Voir la Carte
          </Link>
          <Link href="/reservation" className="px-8 py-3.5 border border-cream/30 text-cream font-medium rounded hover:border-cream/60 transition-all duration-300 hover:-translate-y-0.5">
            Réserver une Table
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 animate-fade-in" style={{ animationDelay: "1.5s", animationFillMode: "both" }}>
        <span className="text-[10px] uppercase tracking-[0.3em] text-muted">Scroll</span>
        <div className="w-px h-8 bg-ember/60 animate-pulse" />
      </div>
    </section>
  );
}
