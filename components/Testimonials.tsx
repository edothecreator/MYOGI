const testimonials = [
  { text: "Enfin un restaurant asiatique à la hauteur à Marrakech. Service impeccable, qualité des plats remarquable et prix surprenants. Le show cooking est un vrai spectacle.", stars: 5 },
  { text: "Une très belle expérience chez MYOGI. Mention spéciale au Chef Omar qui maîtrise cet art à la perfection. Les sushis sont d'un niveau comparable aux meilleures tables japonaises.", stars: 5 },
  { text: "Ouvert jusqu'à 2h du matin, c'est notre spot idéal pour terminer une soirée à Marrakech sur une note gastronomique. Le Myogi Roll est une révélation.", stars: 5 },
];

export default function Testimonials() {
  return (
    <section className="py-24 px-6 bg-deep-ink">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center font-display text-3xl md:text-4xl text-cream mb-16">Vos Avis</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="p-6 bg-lacquer rounded-lg border-l-2 border-ember">
              <div className="flex gap-0.5 mb-4">
                {Array.from({ length: t.stars }).map((_, j) => (
                  <span key={j} className="text-gold-leaf text-sm">⭐</span>
                ))}
              </div>
              <p className="text-cream/90 text-sm leading-relaxed italic">&ldquo;{t.text}&rdquo;</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
