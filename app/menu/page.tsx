"use client";

import { useState } from "react";

const menuData = [
  {
    id: "sushi",
    icon: "🍣",
    title: "Sushis & Rolls",
    titleJp: "寿司",
    items: [
      { name: "Myogi Roll", nameEn: "Myogi Roll", desc: "Crabe, avocat, mangue, saumon, ikura", price: "75", badge: "Signature" },
      { name: "Fire Roll", nameEn: "Fire Roll", desc: "Crevette, crabe, saumon dynamite, banane frit, brie fondu", price: "85", badge: "Chef's Pick" },
      { name: "Honey Roll", nameEn: "Honey Roll", desc: "Coquilles Saint-Jacques, tartare de saumon fumé, crème de truffe", price: "79", badge: "Premium" },
      { name: "Volcano Crunch Roll", nameEn: "Volcano Crunch Roll", desc: "Saumon dynamite, patate douce croustillante", price: "75", badge: null },
      { name: "Ikura Roll", nameEn: "Ikura Roll", desc: "Tempura anguille, saumon flambé, goma wakamé", price: "85", badge: null },
      { name: "Tornado Roll", nameEn: "Tornado Roll", desc: "Tempura crevette, saumon épicé, sauce douce", price: "85", badge: null },
      { name: "Dragon Roll", nameEn: "Dragon Roll", desc: "Tempura crevette, avocat, anguille grillée", price: "89", badge: null },
      { name: "Rainbow Roll", nameEn: "Rainbow Roll", desc: "California roll garni de saumon, thon, crevette", price: "79", badge: null },
      { name: "Sushi Pizza Seafood", nameEn: "Seafood Sushi Pizza", desc: "Saumon, coquille Saint-Jacques, crabe", price: "75", badge: null },
      { name: "Sushi Pizza Salmon", nameEn: "Salmon Sushi Pizza", desc: "Saumon, avocat, sauce spicy", price: "65", badge: null },
      { name: "Sushi Taco Salmon", nameEn: "Salmon Sushi Taco", desc: "Saumon frais, avocat, sauce ponzu", price: "75", badge: null },
      { name: "Sushi Taco Tuna", nameEn: "Tuna Sushi Taco", desc: "Thon frais, mangue, sauce sésame", price: "85", badge: null },
      { name: "California Saumon", nameEn: "Salmon California", desc: "Saumon, avocat, cheese", price: "35", badge: null },
      { name: "California Crevette", nameEn: "Shrimp California", desc: "Crevette tempura, avocat, mayo", price: "40", badge: null },
      { name: "Maki Saumon", nameEn: "Salmon Maki", desc: "Saumon frais, riz vinaigré", price: "30", badge: null },
      { name: "Maki Thon", nameEn: "Tuna Maki", desc: "Thon frais, riz vinaigré", price: "35", badge: null },
      { name: "Harumaki Saumon", nameEn: "Salmon Harumaki", desc: "Saumon, avocat, fromage, frit croustillant", price: "69", badge: null },
      { name: "Harumaki Crevette", nameEn: "Shrimp Harumaki", desc: "Crevette tempura, avocat, sauce spicy", price: "79", badge: null },
    ],
  },
  {
    id: "soupe",
    icon: "🍜",
    title: "Soupes & Ramen",
    titleJp: "麺",
    items: [
      { name: "Beef Ramen", nameEn: "Beef Ramen", desc: "Boeuf mariné, bouillon de boeuf, œuf mollet, champignons shiitake, nori", price: "95", badge: "Chef's Pick" },
      { name: "Chicken Ramen", nameEn: "Chicken Ramen", desc: "Poulet mariné, bouillon de poulet, œuf mollet, légumes", price: "85", badge: null },
      { name: "Tom Yam Khung", nameEn: "Tom Yam Shrimp Soup", desc: "Crevettes, champignons, tomate cerise, galanga, citronnelle", price: "75", badge: "Signature" },
      { name: "Seafood Soup", nameEn: "Seafood Soup", desc: "Crevette, poulpe, calmars, gingembre, citronnelle", price: "80", badge: null },
      { name: "Miso Soup", nameEn: "Miso Soup", desc: "Tofu, algue wakamé, champignons shiitake", price: "45", badge: null },
      { name: "Wonton Soup", nameEn: "Wonton Soup", desc: "Raviolis crevette, bouillon parfumé", price: "55", badge: null },
    ],
  },
  {
    id: "salades",
    icon: "🥗",
    title: "Salades & Appétizers",
    titleJp: "前菜",
    items: [
      { name: "Myogi Signature Salad", nameEn: "Myogi Signature Salad", desc: "Saumon, avocat, mangue, edamame, sauce sésame", price: "85", badge: "Chef's Pick" },
      { name: "Wakamé Salad", nameEn: "Seaweed Salad", desc: "Algue wakamé, sésame, concombre", price: "50", badge: null },
      { name: "Edamame", nameEn: "Edamame", desc: "Fèves de soja, fleur de sel", price: "35", badge: null },
      { name: "Chicken Salad", nameEn: "Asian Chicken Salad", desc: "Poulet grillé, légumes croquants, sauce cacahuète", price: "75", badge: null },
      { name: "Tiradito Saumon", nameEn: "Salmon Tiradito", desc: "Saumon tranché, sauce nikkei, piment", price: "85", badge: "Premium" },
      { name: "Tiradito Thon", nameEn: "Tuna Tiradito", desc: "Thon tranché, sauce ponzu, sésame", price: "85", badge: "Premium" },
      { name: "Tiradito Crevette", nameEn: "Shrimp Tiradito", desc: "Crevettes, sauce passion, coriandre", price: "85", badge: "Premium" },
      { name: "Tiradito Poulpe", nameEn: "Octopus Tiradito", desc: "Poulpe grillé, sauce chimichurri asiatique", price: "85", badge: "Premium" },
    ],
  },
  {
    id: "dimsum",
    icon: "🥢",
    title: "Dim Sum & Gyozas",
    titleJp: "餃子",
    items: [
      { name: "Gyoza Poulet", nameEn: "Chicken Gyoza", desc: "Raviolis grillés au poulet, sauce ponzu (6 pcs)", price: "65", badge: null },
      { name: "Gyoza Crevette", nameEn: "Shrimp Gyoza", desc: "Raviolis vapeur aux crevettes (6 pcs)", price: "75", badge: null },
      { name: "Dim Sum Mixte", nameEn: "Mixed Dim Sum", desc: "Assortiment vapeur : crevette, poulet, légumes (8 pcs)", price: "75", badge: null },
      { name: "Nems Vietnamiens", nameEn: "Vietnamese Spring Rolls", desc: "Porc, vermicelles, légumes, frits (8 pcs)", price: "55", badge: null },
      { name: "Nems Crevette", nameEn: "Shrimp Spring Rolls", desc: "Crevettes, légumes croquants (8 pcs)", price: "65", badge: null },
      { name: "Fresh Rolls Saumon", nameEn: "Salmon Fresh Rolls", desc: "Saumon frais, avocat, concombre, riz (3 pcs)", price: "55", badge: null },
      { name: "Fresh Rolls Crevette", nameEn: "Shrimp Fresh Rolls", desc: "Crevettes, menthe, vermicelles (3 pcs)", price: "45", badge: null },
      { name: "Nems Thaï Poulet", nameEn: "Thai Chicken Rolls", desc: "Poulet, curry, légumes (4 pcs)", price: "45", badge: null },
    ],
  },
  {
    id: "bentos",
    icon: "🍱",
    title: "Bentos",
    titleJp: "弁当",
    items: [
      { name: "Bento Silver", nameEn: "Silver Bento", desc: "Assortiment sushi, maki, california, salade, soupe miso", price: "130", badge: null },
      { name: "Bento Seafood", nameEn: "Seafood Bento", desc: "Sashimi, sushi crevette, california, tempura, soupe", price: "140", badge: null },
      { name: "Bento Sensation", nameEn: "Sensation Bento", desc: "Signature rolls, nigiri premium, salade wakamé, dessert", price: "150", badge: null },
      { name: "Bento Signature", nameEn: "Signature Bento", desc: "Le meilleur de MYŌGI : chef's selection, 12 pièces premium", price: "160", badge: "Signature" },
    ],
  },
  {
    id: "poke",
    icon: "🫙",
    title: "Poké Bowls",
    titleJp: "丼",
    items: [
      { name: "Teriyaki Salmon Poké", nameEn: "Teriyaki Salmon Poké", desc: "Saumon mi cuit, edamame, avocat, wakamé, sauce ponzu", price: "95", badge: "Chef's Pick" },
      { name: "Beef Poké", nameEn: "Beef Poké Bowl", desc: "Boeuf mariné, mangue, oignons frits, riz vinaigré", price: "95", badge: null },
      { name: "Tuna Tataki Poké", nameEn: "Tuna Tataki Poké", desc: "Thon mi cuit, sauce miso doux, sésame", price: "85", badge: null },
      { name: "Tempura Shrimp Poké", nameEn: "Tempura Shrimp Poké", desc: "Crevette panée, sauce kamikaze, avocat", price: "90", badge: null },
      { name: "Chicken Poké", nameEn: "Chicken Poké Bowl", desc: "Poulet teriyaki, edamame, carotte, concombre", price: "75", badge: null },
    ],
  },
  {
    id: "wok",
    icon: "🍛",
    title: "Wok & Noodles",
    titleJp: "麺類",
    items: [
      { name: "Seafood Pad Thai", nameEn: "Seafood Pad Thai", desc: "Fruits de mer, nouilles de riz, germe de soja, œuf, cacahuètes", price: "110", badge: null },
      { name: "Chicken Pad Thai", nameEn: "Chicken Pad Thai", desc: "Poulet, nouilles de riz, légumes, sauce tamarin", price: "75", badge: null },
      { name: "Shrimp Pad Thai", nameEn: "Shrimp Pad Thai", desc: "Crevettes, nouilles de riz, œuf, oignons verts", price: "95", badge: null },
      { name: "Special Noodles", nameEn: "Special Wok Noodles", desc: "Calamar, crevette, poulet, légumes sautés", price: "110", badge: null },
      { name: "Beef Fried Rice", nameEn: "Beef Fried Rice", desc: "Boeuf mariné, légumes croquants, œuf, riz jasmin", price: "95", badge: null },
      { name: "Seafood Fried Rice", nameEn: "Seafood Fried Rice", desc: "Crevettes, calamar, légumes, riz sauté", price: "110", badge: null },
      { name: "Chicken Fried Rice", nameEn: "Chicken Fried Rice", desc: "Poulet, légumes, œuf, riz jasmin", price: "65", badge: null },
      { name: "Vegetable Wok Noodles", nameEn: "Vegetable Wok Noodles", desc: "Légumes de saison, nouilles sautées, sauce soja", price: "65", badge: "Végétarien" },
    ],
  },
  {
    id: "curry",
    icon: "🥘",
    title: "Curry Thaï",
    titleJp: "咖喱",
    items: [
      { name: "Thai Curry Seafood", nameEn: "Thai Seafood Curry", desc: "Fruits de mer, lait de coco, légumes, riz jasmin", price: "110", badge: null },
      { name: "Thai Curry Chicken", nameEn: "Thai Chicken Curry", desc: "Poulet, lait de coco, bambou, basilic thaï", price: "75", badge: null },
      { name: "Thai Curry Shrimp", nameEn: "Thai Shrimp Curry", desc: "Crevettes, lait de coco, aubergine, piment", price: "95", badge: null },
      { name: "Green Curry Vegetables", nameEn: "Green Vegetable Curry", desc: "Légumes de saison, lait de coco, basilic", price: "75", badge: "Végétarien" },
    ],
  },
  {
    id: "showcooking",
    icon: "🔥",
    title: "Show Cooking (Yakitori)",
    titleJp: "焼鳥",
    items: [
      { name: "Yakitori Poulet", nameEn: "Chicken Yakitori", desc: "Brochettes de poulet grillé, sauce teriyaki (3 pcs)", price: "75", badge: null },
      { name: "Yakitori Boeuf", nameEn: "Beef Yakitori", desc: "Brochettes de boeuf mariné, sauce BBQ japonaise (3 pcs)", price: "95", badge: null },
      { name: "Yakitori Crevette", nameEn: "Shrimp Yakitori", desc: "Brochettes de crevettes grillées, beurre yuzu (3 pcs)", price: "85", badge: null },
      { name: "Yakitori Saumon", nameEn: "Salmon Yakitori", desc: "Brochettes de saumon, sauce teriyaki miso (3 pcs)", price: "85", badge: null },
    ],
  },
  {
    id: "boissons",
    icon: "🧃",
    title: "Boissons",
    titleJp: "飲物",
    items: [
      { name: "Mocktail Sakura", nameEn: "Sakura Mocktail", desc: "Litchi, rose, eau pétillante, sirop de cerise", price: "45", badge: null },
      { name: "Mocktail Yuzu Fizz", nameEn: "Yuzu Fizz Mocktail", desc: "Yuzu, gingembre, menthe, tonic", price: "45", badge: null },
      { name: "Mocktail Passion Asia", nameEn: "Asian Passion Mocktail", desc: "Fruit de la passion, mangue, citron vert", price: "40", badge: null },
      { name: "Detox Green", nameEn: "Green Detox Smoothie", desc: "Épinard, pomme verte, gingembre, citron", price: "55", badge: null },
      { name: "Detox Berry", nameEn: "Berry Detox Smoothie", desc: "Fruits rouges, banane, graines de chia", price: "55", badge: null },
      { name: "Jus d'Orange Frais", nameEn: "Fresh Orange Juice", desc: "Oranges pressées à la minute", price: "30", badge: null },
      { name: "Jus Mixte", nameEn: "Mixed Fresh Juice", desc: "Orange, carotte, gingembre", price: "40", badge: null },
      { name: "Thé Vert Japonais", nameEn: "Japanese Green Tea", desc: "Sencha premium, servi chaud", price: "25", badge: null },
    ],
  },
  {
    id: "desserts",
    icon: "🍮",
    title: "Desserts",
    titleJp: "甘味",
    items: [
      { name: "Mochi Ice Cream", nameEn: "Mochi Ice Cream", desc: "Assortiment de mochis glacés (3 pcs)", price: "50", badge: null },
      { name: "Tempura Banana", nameEn: "Banana Tempura", desc: "Banane en tempura, glace vanille, caramel", price: "55", badge: null },
      { name: "Matcha Tiramisu", nameEn: "Matcha Tiramisu", desc: "Tiramisu au thé vert matcha", price: "60", badge: null },
      { name: "Cheesecake Yuzu", nameEn: "Yuzu Cheesecake", desc: "Cheesecake japonais, coulis yuzu", price: "65", badge: null },
      { name: "Fondant Chocolat", nameEn: "Chocolate Fondant", desc: "Cœur coulant, glace sésame noir", price: "70", badge: null },
      { name: "Fruit Platter", nameEn: "Fresh Fruit Platter", desc: "Fruits de saison, coulis mangue", price: "40", badge: null },
    ],
  },
];

const kidsMenu = [
  { name: "Little Sushi Chef", nameEn: "Little Sushi Chef", desc: "6 pièces maki saumon/avocat, edamame, jus", price: "80" },
  { name: "Little Naruto", nameEn: "Little Naruto", desc: "Mini ramen poulet, gyoza (2 pcs), boisson", price: "85" },
  { name: "Little Ninja", nameEn: "Little Ninja", desc: "Riz sauté poulet, nems (2 pcs), glace", price: "75" },
  { name: "Little Samurai", nameEn: "Little Samurai", desc: "Chicken nuggets tempura, frites, boisson", price: "75" },
];

const myogiBoxes = [
  { pieces: "12 pcs", price: "89–129 MDH", desc: "Assortiment maki, california, nigiri" },
  { pieces: "24 pcs", price: "175–249 MDH", desc: "Sélection variée sushi, maki, california" },
  { pieces: "36 pcs", price: "259–390 MDH", desc: "Grand assortiment avec signature rolls" },
  { pieces: "50 pcs", price: "400–500 MDH", desc: "Plateau festif, idéal pour 4-6 personnes" },
  { pieces: "100 pcs", price: "750–950 MDH", desc: "Plateau royal, idéal pour événements" },
];

export default function MenuPage() {
  const [activeSection, setActiveSection] = useState("sushi");

  const getBadgeColor = (badge: string | null) => {
    if (!badge) return "";
    switch (badge) {
      case "Signature": return "bg-gold-leaf/20 text-gold-leaf";
      case "Chef's Pick": return "bg-ember/20 text-ember";
      case "Premium": return "bg-gold-leaf/20 text-gold-leaf";
      case "Végétarien": return "bg-jade/20 text-jade";
      default: return "bg-ember/20 text-ember";
    }
  };

  return (
    <div className="min-h-screen bg-void pt-24">
      {/* Header */}
      <div className="text-center px-6 py-12">
        <h1 className="font-display text-4xl md:text-5xl text-cream">Notre Carte</h1>
        <p className="mt-4 text-muted text-sm">
          Cuisine Japonaise · Thaïlandaise · Fusion — Prix en Dirhams Marocains (MDH)
        </p>
      </div>

      <div className="max-w-7xl mx-auto px-6 pb-24 flex flex-col lg:flex-row gap-8">
        {/* Sidebar - Desktop */}
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-28 space-y-1">
            {menuData.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveSection(cat.id);
                  document.getElementById(cat.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm transition-all duration-300 ${
                  activeSection === cat.id
                    ? "bg-ember/10 text-ember border-l-2 border-ember"
                    : "text-muted hover:text-cream hover:bg-deep-ink"
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.title}
              </button>
            ))}
          </div>
        </aside>

        {/* Mobile tabs */}
        <div className="lg:hidden overflow-x-auto tabs-scroll flex gap-2 pb-4 -mx-6 px-6">
          {menuData.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveSection(cat.id);
                document.getElementById(cat.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
              }}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-xs whitespace-nowrap transition-all ${
                activeSection === cat.id
                  ? "bg-ember text-cream"
                  : "bg-deep-ink text-muted border border-line/50"
              }`}
            >
              {cat.icon} {cat.title}
            </button>
          ))}
        </div>

        {/* Menu Content */}
        <div className="flex-1 space-y-16">
          {menuData.map((category) => (
            <section key={category.id} id={category.id}>
              <div className="flex items-baseline gap-4 mb-8">
                <h2 className="font-display text-2xl md:text-3xl text-cream">
                  {category.title}
                </h2>
                <span className="text-2xl text-cream/[0.06] font-display" aria-hidden="true">
                  {category.titleJp}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {category.items.map((item) => (
                  <div
                    key={item.name}
                    className="p-4 bg-deep-ink rounded-lg border border-line/30 hover:border-line/60 transition-colors"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-display text-base text-cream">{item.name}</h3>
                          {item.badge && (
                            <span className={`px-2 py-0.5 text-[10px] rounded-full font-medium ${getBadgeColor(item.badge)}`}>
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <p className="text-muted/70 text-xs italic mt-0.5">{item.nameEn}</p>
                        <p className="text-muted text-sm mt-1">{item.desc}</p>
                      </div>
                      <span className="font-accent text-lg text-gold-leaf ml-3 whitespace-nowrap">
                        {item.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}

          {/* Bentos Special Section */}
          <section id="bentos-special" className="mt-16">
            <h2 className="font-display text-2xl md:text-3xl text-cream mb-8">
              🍱 Myogi Box — À Emporter
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {myogiBoxes.map((box) => (
                <div
                  key={box.pieces}
                  className="p-6 bg-deep-ink rounded-lg border border-gold-leaf/20 text-center hover:border-gold-leaf/40 transition-colors"
                >
                  <p className="font-accent text-3xl text-gold-leaf">{box.pieces}</p>
                  <p className="text-muted text-sm mt-2">{box.desc}</p>
                  <p className="font-accent text-lg text-cream mt-3">{box.price}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Kids Menu */}
          <section id="kids" className="mt-16">
            <h2 className="font-display text-2xl md:text-3xl text-cream mb-2">
              👶 Menu Enfants
            </h2>
            <p className="text-muted text-sm mb-8">Pour les petits gourmands de moins de 12 ans</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {kidsMenu.map((item) => (
                <div
                  key={item.name}
                  className="p-4 bg-lacquer/50 rounded-lg border border-line/30"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-display text-base text-cream">{item.name}</h3>
                      <p className="text-muted/70 text-xs italic">{item.nameEn}</p>
                      <p className="text-muted text-sm mt-1">{item.desc}</p>
                    </div>
                    <span className="font-accent text-lg text-gold-leaf ml-3">{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
