import Link from "next/link";

export default function AboutTeaser() {
  return (
    <section className="py-24 px-6 bg-void">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
        <div className="lg:col-span-3 relative">
          <div className="relative rounded-lg overflow-hidden aspect-[4/3]">
            <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800&q=80" alt="Chef en action au show cooking MYŌGI" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-r from-void/40 to-transparent" />
          </div>
        </div>
        <div className="lg:col-span-2">
          <span className="text-xs uppercase tracking-[0.3em] text-ember font-body">Notre Philosophie</span>
          <h2 className="mt-4 font-display text-3xl md:text-[42px] text-cream leading-tight">L&apos;Asie dans toute sa splendeur</h2>
          <div className="mt-6 space-y-4 text-muted text-sm leading-relaxed">
            <p>Au cœur de Marrakech, MYŌGI vous transporte dans un voyage sensoriel à travers les grandes cuisines d&apos;Asie. Du Japon à la Thaïlande, chaque plat est une création du Chef Omar, réalisée avec des ingrédients frais soigneusement sélectionnés.</p>
            <p>Notre show cooking transforme votre repas en spectacle. Regardez nos chefs opérer devant vous, dans une ambiance feutrée et élégante qui ne s&apos;éteint qu&apos;à 2h du matin.</p>
          </div>
          <Link href="/concept" className="inline-flex items-center gap-2 mt-8 text-ember text-sm font-medium group/link">
            Découvrir notre histoire
            <span className="inline-block transition-transform duration-300 group-hover/link:translate-x-1">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
