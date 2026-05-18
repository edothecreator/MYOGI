"use client";

import { useState } from "react";

const filters = ["Tout", "Sushis & Rolls", "Plats Chauds", "Boissons", "Ambiance"];

const images = [
  { src: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80", alt: "Sushi platter signature MYŌGI", category: "Sushis & Rolls" },
  { src: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=600&q=80", alt: "Maki rolls frais", category: "Sushis & Rolls" },
  { src: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=600&q=80", alt: "Ramen fumant", category: "Plats Chauds" },
  { src: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&q=80", alt: "Intérieur du restaurant MYŌGI", category: "Ambiance" },
  { src: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=80", alt: "Chef en action show cooking", category: "Ambiance" },
  { src: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80", alt: "Poké bowl coloré", category: "Plats Chauds" },
  { src: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=600&q=80", alt: "Sushi nigiri premium", category: "Sushis & Rolls" },
  { src: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=600&q=80", alt: "Tom Yam soupe thaï", category: "Plats Chauds" },
  { src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=600&q=80", alt: "Mocktail signature", category: "Boissons" },
  { src: "https://images.unsplash.com/photo-1590846406792-0adc7f938f1d?w=600&q=80", alt: "Ambiance restaurant sombre", category: "Ambiance" },
  { src: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=600&q=80", alt: "Sashimi frais", category: "Sushis & Rolls" },
  { src: "https://images.unsplash.com/photo-1555126634-323283e090fa?w=600&q=80", alt: "Cocktail sans alcool", category: "Boissons" },
  { src: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?w=600&q=80", alt: "Wok en flammes", category: "Plats Chauds" },
  { src: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&q=80", alt: "Détail décoration asiatique", category: "Ambiance" },
  { src: "https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&q=80", alt: "California rolls", category: "Sushis & Rolls" },
  { src: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&q=80", alt: "Brochettes yakitori", category: "Plats Chauds" },
  { src: "https://images.unsplash.com/photo-1497534446932-c925b458314e?w=600&q=80", alt: "Jus frais colorés", category: "Boissons" },
  { src: "https://images.unsplash.com/photo-1552566626-52f8b828add9?w=600&q=80", alt: "Table dressée restaurant", category: "Ambiance" },
];

export default function GaleriePage() {
  const [activeFilter, setActiveFilter] = useState("Tout");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const filtered = activeFilter === "Tout" ? images : images.filter((img) => img.category === activeFilter);

  return (
    <div className="min-h-screen bg-void pt-24">
      <div className="text-center px-6 py-12">
        <h1 className="font-display text-4xl md:text-5xl text-cream">Galerie</h1>
        <p className="mt-4 text-muted text-sm">Découvrez l&apos;univers MYŌGI en images</p>
      </div>

      <div className="flex justify-center gap-2 px-6 mb-12 flex-wrap">
        {filters.map((f) => (
          <button key={f} onClick={() => setActiveFilter(f)} className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${activeFilter === f ? "bg-ember text-cream" : "bg-deep-ink text-muted hover:text-cream border border-line/50"}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24">
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {filtered.map((img, i) => (
            <div key={img.src} className="break-inside-avoid cursor-pointer group relative overflow-hidden rounded-lg" onClick={() => setLightbox(i)}>
              <img src={img.src} alt={img.alt} className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-500" loading="lazy" />
              <div className="absolute inset-0 bg-ember/0 group-hover:bg-ember/10 transition-colors duration-300 rounded-lg" />
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className="fixed inset-0 z-[100] bg-void/95 flex items-center justify-center p-6" onClick={() => setLightbox(null)}>
          <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox - 1 + filtered.length) % filtered.length); }} className="absolute left-4 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream text-4xl p-2" aria-label="Image précédente">‹</button>
          <img src={filtered[lightbox].src} alt={filtered[lightbox].alt} className="max-w-full max-h-[80vh] object-contain rounded-lg" onClick={(e) => e.stopPropagation()} />
          <button onClick={(e) => { e.stopPropagation(); setLightbox((lightbox + 1) % filtered.length); }} className="absolute right-4 top-1/2 -translate-y-1/2 text-cream/60 hover:text-cream text-4xl p-2" aria-label="Image suivante">›</button>
          <button onClick={() => setLightbox(null)} className="absolute top-4 right-4 text-cream/60 hover:text-cream text-2xl p-2" aria-label="Fermer">✕</button>
        </div>
      )}
    </div>
  );
}
