const concepts = [
  {
    title: "Sushi & Japonais",
    description: "L'art du sushi entre les mains de notre Maître Chef. Rolls signature, tatakis, sashimis et nigiris préparés à la minute avec des produits d'exception.",
  },
  {
    title: "Thaï & Wok",
    description: "Des saveurs thaïlandaises authentiques : curry au lait de coco, pad thai, noodles wok et soupes parfumées à la citronnelle et au galanga.",
  },
  {
    title: "Show Cooking",
    description: "Vivez l'expérience MYŌGI : regardez nos chefs préparer vos plats devant vous dans une atmosphère électrisante.",
  },
];

export default function ConceptCards() {
  return (
    <section className="py-24 px-6 bg-void">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-center font-display text-3xl md:text-4xl text-cream mb-16">Nos Univers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {concepts.map((concept) => (
            <div key={concept.title} className="group relative p-8 bg-deep-ink rounded-lg border border-line/50 hover:border-ember/40 transition-all duration-500 hover:-translate-y-1.5">
              <div className="red-line w-12 mb-4" />
              <h3 className="font-display text-xl text-cream mb-3">{concept.title}</h3>
              <p className="text-muted text-sm leading-relaxed">{concept.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
