const values = [
  { icon: "🌿", title: "Fraîcheur", desc: "Des ingrédients frais sélectionnés chaque jour auprès de nos fournisseurs de confiance." },
  { icon: "🎯", title: "Précision", desc: "Chaque coupe, chaque assaisonnement est exécuté avec la rigueur d'un artisan japonais." },
  { icon: "🏮", title: "Authenticité", desc: "Des recettes fidèles aux traditions asiatiques, adaptées avec respect aux palais locaux." },
  { icon: "🤝", title: "Convivialité", desc: "Un accueil chaleureux dans un cadre raffiné, ouvert à tous jusqu'à 2h du matin." },
];

export default function ConceptPage() {
  return (
    <div className="min-h-screen bg-void">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80')" }}>
          <div className="absolute inset-0 bg-void/80" />
        </div>
        <h1 className="relative z-10 font-display text-4xl md:text-6xl text-cream text-center px-6">
          L&apos;Art de la Table Asiatique
        </h1>
      </section>

      {/* Notre Histoire */}
      <section className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <span className="text-xs uppercase tracking-[0.3em] text-ember">Notre Histoire</span>
          <h2 className="mt-4 font-display text-3xl md:text-4xl text-cream">Né d&apos;une vision</h2>
          <div className="mt-6 red-line w-16" />
          <p className="mt-8 text-muted leading-relaxed text-base">
            MYŌGI est né d&apos;une vision : apporter l&apos;excellence de la gastronomie asiatique au cœur de Marrakech. Dans un cadre raffiné où le bois sombre, la pierre et la lumière tamisée créent une atmosphère hors du temps, notre équipe passionnée vous invite à un voyage culinaire sans frontières.
          </p>
          <p className="mt-4 text-muted leading-relaxed text-base">
            Du Japon à la Thaïlande, en passant par la Chine, chaque plat raconte une histoire. Celle d&apos;un savoir-faire ancestral sublimé par la créativité de notre chef, dans un restaurant qui ne ressemble à aucun autre à Marrakech.
          </p>
        </div>
      </section>

      {/* Chef Omar */}
      <section className="py-24 px-6 bg-deep-ink">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative rounded-lg overflow-hidden aspect-[3/4]">
            <img src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600&q=80" alt="Chef Omar en cuisine" className="w-full h-full object-cover" loading="lazy" />
            <div className="absolute inset-0 bg-gradient-to-t from-void/60 to-transparent" />
          </div>
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-ember">Le Chef</span>
            <h2 className="mt-4 font-display text-3xl md:text-4xl text-cream">Chef Omar</h2>
            <div className="mt-6 red-line w-16" />
            <p className="mt-8 text-muted leading-relaxed">
              À la tête de notre cuisine, le Chef Omar incarne la philosophie MYŌGI : précision japonaise, générosité thaïlandaise, créativité sans limites. Formé aux techniques asiatiques, il sublime chaque ingrédient dans un show cooking qui transforme votre repas en spectacle vivant.
            </p>
            <p className="mt-4 text-muted leading-relaxed">
              Mentionné par nom dans les avis de nos clients, Chef Omar apporte une touche personnelle et artisanale à chaque assiette qui quitte sa cuisine.
            </p>
          </div>
        </div>
      </section>

      {/* Show Cooking Process */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-center font-display text-3xl md:text-4xl text-cream mb-16">Le Show Cooking</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { step: "01", title: "Sélection des ingrédients", desc: "Chaque produit est choisi avec soin pour sa fraîcheur et sa qualité exceptionnelle.", img: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=400&q=80" },
              { step: "02", title: "Préparation en direct", desc: "Devant vos yeux, nos chefs transforment les ingrédients en œuvres d'art culinaires.", img: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=400&q=80" },
              { step: "03", title: "L'assiette finale", desc: "Un dressage minutieux qui ravit les yeux avant de conquérir le palais.", img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80" },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="relative rounded-lg overflow-hidden aspect-square mb-6">
                  <img src={item.img} alt={item.title} className="w-full h-full object-cover" loading="lazy" />
                  <div className="absolute inset-0 bg-void/30" />
                  <span className="absolute top-4 left-4 font-accent text-4xl text-ember/80">{item.step}</span>
                </div>
                <h3 className="font-display text-lg text-cream">{item.title}</h3>
                <p className="mt-2 text-muted text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Nos Valeurs */}
      <section className="py-24 px-6 bg-deep-ink">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-center font-display text-3xl md:text-4xl text-cream mb-16">Nos Valeurs</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="p-6 bg-lacquer rounded-lg border border-line/30 text-center">
                <span className="text-3xl">{v.icon}</span>
                <h3 className="mt-4 font-display text-lg text-cream">{v.title}</h3>
                <p className="mt-2 text-muted text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
