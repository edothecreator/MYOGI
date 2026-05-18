const dishes = [
  { name: "Myogi Roll", description: "Crabe, avocat, mangue, saumon, ikura", price: "75 MDH", badge: "Signature", image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80" },
  { name: "Fire Roll", description: "Crevette, crabe, saumon dynamite, banane frit, brie fondu", price: "85 MDH", badge: "Signature", image: "https://images.unsplash.com/photo-1617196034796-73dfa7b1fd56?w=400&q=80" },
  { name: "Beef Ramen", description: "Boeuf mariné, bouillon de boeuf, oeuf mollet, champignons shiitake", price: "95 MDH", badge: "Ramen", image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80" },
  { name: "Tom Yam Khung", description: "Crevettes, champignons, tomate cerise, galanga, citronnelle", price: "75 MDH", badge: "Soupe", image: "https://images.unsplash.com/photo-1548943487-a2e4e43b4853?w=400&q=80" },
  { name: "Teriyaki Salmon Poké", description: "Saumon mi cuit, edamame, avocat, wakamé, sauce ponzu", price: "95 MDH", badge: "Poké Bowl", image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&q=80" },
  { name: "Honey Roll", description: "Coquilles Saint-Jacques, tartare de saumon fumé, crème de truffe", price: "79 MDH", badge: "Premium", image: "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?w=400&q=80" },
];

export default function DishCarousel() {
  return (
    <section className="py-24 bg-deep-ink overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-display text-3xl md:text-4xl text-cream mb-12">Nos Créations</h2>
        <div className="flex gap-6 overflow-x-auto carousel-scroll pb-4 -mx-6 px-6">
          {dishes.map((dish) => (
            <div key={dish.name} className="flex-shrink-0 w-[300px] sm:w-[340px] bg-lacquer rounded-lg overflow-hidden border border-line/30 hover:border-ember/30 transition-all duration-300 group">
              <div className="relative h-48 overflow-hidden">
                <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" loading="lazy" />
                <div className="absolute top-3 left-3">
                  <span className="px-3 py-1 bg-ember text-cream text-xs rounded-full font-medium">{dish.badge}</span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-display text-lg text-cream mb-1">{dish.name}</h3>
                <p className="text-muted text-sm mb-3">{dish.description}</p>
                <p className="font-accent text-xl text-gold-leaf">{dish.price}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
